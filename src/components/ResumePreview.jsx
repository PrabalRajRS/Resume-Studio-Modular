import React, { useLayoutEffect, useRef, useState } from 'react';
import { Plus, Mail, Phone, MapPin, Globe, Minus, ChevronLeft, ChevronRight } from 'lucide-react';
import { templates } from '../data/templates';

function paperStyle(d, pageHeight) {
    const padding = { top: 15, right: 15, bottom: 15, left: 15, ...d.pagePadding };
    return {
        '--accent': d.color,
        '--font': d.font,
        '--size': d.size + 'pt',
        '--space': d.spacing + 'px',
        '--headweight': d.bold ? 700 : 400,
        '--substyle': d.italic ? 'italic' : 'normal',
        '--decoration': d.underline ? 'underline' : 'none',
        '--sidebar-font': d.sidebarFont || 'Arial',
        '--sidebar-text': d.sidebarTextColor || '#ffffff',
        '--right-column-font': d.rightColumnFont || 'Arial',
        '--right-column-text': d.rightColumnTextColor || '#202938',
        '--page-padding-top': `${padding.top}mm`,
        '--page-padding-right': `${padding.right}mm`,
        '--page-padding-bottom': `${padding.bottom}mm`,
        '--page-padding-left': `${padding.left}mm`,
        padding:
            'var(--page-padding-top) var(--page-padding-right) var(--page-padding-bottom) var(--page-padding-left)',
        minHeight: pageHeight,
        height: pageHeight,
    };
}

function Header({ d, ...props }) {
    return (
        <div {...props} className="resumeheader">
            {d.photo && (
                <img
                    className={'portrait photo-' + (d.photoSide || 'left')}
                    src={d.photo}
                    alt="Profile"
                    style={{ '--photo-size': `${d.photoSize || 70}px` }}
                />
            )}
            <h1>{d.name}</h1>
            <div className="role">{d.role}</div>
            <div className="contacts">
                {[
                    [Mail, d.email],
                    [Phone, d.phone],
                    [MapPin, d.location],
                    [Globe, d.website],
                ]
                    .filter((x) => x[1])
                    .map(([I, v], i) => (
                        <span key={i}>
                            {d.icons && <I size={13} />} {v}
                        </span>
                    ))}
            </div>
        </div>
    );
}

function Entry({ d, a, forceBullet = false }) {
    return (
        <div className="resumeentry">
            {a.title && <strong>{a.title}</strong>}
            {(a.sub || a.date) && (
                <div className="sub">
                    <span>{a.sub}</span>
                    <span>{a.date}</span>
                </div>
            )}
            {a.body &&
                (d.bullets && (a.body.includes('\n') || forceBullet) ? (
                    <ul>
                        <li>{a.body}</li>
                    </ul>
                ) : (
                    <p>{a.body}</p>
                ))}
        </div>
    );
}

function buildBlocks(d, visible) {
    const blocks = [{ id: 'header', column: d.headerColumn || 'left', node: <Header d={d} /> }];
    if (d.summary) {
        blocks.push({
            id: 'summary',
            column: d.summaryColumn || 'right',
            node: (
                <section>
                    <h3>Professional summary</h3>
                    <p>{d.summary}</p>
                </section>
            ),
        });
    }

    visible.forEach((s) => {
        (s.items || []).forEach((a, itemIndex) => {
            const lines = a.body ? a.body.split('\n').filter(Boolean) : [];
            const firstEntry = { ...a, body: lines[0] || '' };
            const id = `section-${s.id}-${itemIndex}`;

            blocks.push({
                id: `${id}-0`,
                column: s.column || 'right',
                node: (
                    <section>
                        {itemIndex === 0 && <h3>{s.name}</h3>}
                        <Entry d={d} a={firstEntry} forceBullet={d.bullets && lines.length > 1} />
                    </section>
                ),
            });

            lines.slice(1).forEach((line, lineIndex) => {
                blocks.push({
                    id: `${id}-${lineIndex + 1}`,
                    column: s.column || 'right',
                    node: (
                        <section>
                            <Entry
                                d={d}
                                a={{ ...a, title: '', sub: '', date: '', body: line }}
                                forceBullet={d.bullets}
                            />
                        </section>
                    ),
                });
            });
        });
    });

    return blocks;
}

function SidebarColumns({ blocks, ids, blockMap, blockColumns }) {
    const selected = ids ? ids.map((id) => ({ id, node: blockMap.get(id), column: blockColumns.get(id) })) : blocks;
    const renderColumn = (column) => {
        const items = selected.filter((b) => b.column === column);
        const header = items.find((b) => b.id === 'header');
        const body = items.filter((b) => b.id !== 'header');
        return (
            <>
                {header &&
                    React.cloneElement(header.node, {
                        'data-block-id': header.id,
                        key: header.id,
                    })}
                {body.length > 0 && (
                    <div className="resumebody">
                        {body.map((b) => React.cloneElement(b.node, { 'data-block-id': b.id, key: b.id }))}
                    </div>
                )}
            </>
        );
    };

    return (
        <>
            <div className="sidebar-column sidebar-left">{renderColumn('left')}</div>
            <div className="sidebar-column sidebar-right">{renderColumn('right')}</div>
        </>
    );
}

function pageCapacity(paper) {
    const style = getComputedStyle(paper);
    const footerReserve = (12 * 96) / 25.4;
    return paper.clientHeight - parsed(style.paddingTop) - parsed(style.paddingBottom) - footerReserve;
}

function parsed(value) {
    return parseFloat(value) || 0;
}

export default function ResumePreview({ d, zoom, Z, layout, visible }) {
    const paper = useRef(),
        wrap = useRef(),
        stack = useRef(),
        measure = useRef();
    const [pages, setPages] = useState([]);
    const [currentPage, setCurrentPage] = useState(0);
    const pageHeight = d.format === 'Letter' ? '279.4mm' : '297mm';
    const pageMode = d.pageMode || 'single';
    const sidebarSide = d.sidebarSide || 'left';
    const blocks = buildBlocks(d, visible);
    const blockMap = new Map(blocks.map((b) => [b.id, b.node]));
    const blockColumns = new Map(blocks.map((b) => [b.id, b.column]));

    useLayoutEffect(() => {
        const resize = () => {
            const target = pageMode === 'multiple' ? stack.current : paper.current;
            if (target && wrap.current) wrap.current.style.height = (target.scrollHeight * zoom) / 100 + 'px';
        };
        resize();
        const observer = new ResizeObserver(resize);
        const target = pageMode === 'multiple' ? stack.current : paper.current;
        if (target) observer.observe(target);
        return () => observer.disconnect();
    }, [d, zoom, pageMode]);

    useLayoutEffect(() => {
        if (pageMode !== 'multiple' || !measure.current) return;

        const paginate = () => {
            const nodes = [...measure.current.querySelectorAll('[data-block-id]')];
            const capacity = pageCapacity(measure.current);
            const result = [],
                current = [];
            let used = 0;

            nodes.forEach((node) => {
                const height = node.offsetHeight + parsed(getComputedStyle(node).marginBottom);
                if (current.length && used + height > capacity) {
                    result.push(current.splice(0));
                    used = 0;
                }
                current.push(node.dataset.blockId);
                used += height;
            });

            if (current.length) result.push(current);
            setPages(result);
            setCurrentPage((page) => Math.min(page, result.length - 1));
        };

        paginate();
        const observer = new ResizeObserver(paginate);
        observer.observe(measure.current);
        return () => observer.disconnect();
    }, [d, visible, pageMode, zoom]);

    const singleStyle = { ...paperStyle(d, pageHeight), minHeight: pageHeight, height: 'auto' };
    const multiStyle = { ...paperStyle(d, pageHeight), height: pageHeight, minHeight: 0 };
    const visiblePage = pages[currentPage] || [];

    return (
        <main className="canvas">
            <div className="canvasbar">
                <div>
                    <b>Live preview</b>
                    <small>
                        {d.format} · {templates[d.template]?.[0]}
                    </small>
                </div>
                <div className="canvas-actions">
                    <div className="zoom">
                        <button onClick={() => Z(Math.max(35, zoom - 10))}>
                            <Minus size={15} />
                        </button>
                        {zoom}%
                        <button onClick={() => Z(Math.min(100, zoom + 10))}>
                            <Plus size={15} />
                        </button>
                    </div>
                    {pageMode === 'multiple' && (
                        <div className="page-nav">
                            <button
                                disabled={currentPage === 0}
                                onClick={() => setCurrentPage((page) => Math.max(0, page - 1))}
                                aria-label="Previous page"
                            >
                                <ChevronLeft size={15} />
                            </button>
                            <span>
                                {pages.length ? currentPage + 1 : 1} / {pages.length || 1}
                            </span>
                            <button
                                disabled={currentPage >= pages.length - 1}
                                onClick={() => setCurrentPage((page) => Math.min(pages.length - 1, page + 1))}
                                aria-label="Next page"
                            >
                                <ChevronRight size={15} />
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <div ref={wrap} className="paperwrap" style={{ '--zoom': zoom / 100 }}>
                {pageMode === 'multiple' ? (
                    <>
                        <div ref={stack} className="paper-stack">
                            {visiblePage.length > 0 && (
                                <article
                                    className={
                                        'paper page-sheet ' +
                                        layout +
                                        (layout === 'sidebar' && sidebarSide === 'right' ? ' right' : '')
                                    }
                                    style={multiStyle}
                                >
                                    {layout === 'sidebar' ? (
                                        <SidebarColumns
                                            blocks={blocks}
                                            ids={visiblePage}
                                            blockMap={blockMap}
                                            blockColumns={blockColumns}
                                        />
                                    ) : (
                                        <>
                                            {visiblePage.includes('header') &&
                                                React.cloneElement(blockMap.get('header'), {
                                                    'data-block-id': 'header',
                                                    key: 'header',
                                                })}
                                            <div className="resumebody">
                                                {visiblePage
                                                    .filter((id) => id !== 'header')
                                                    .map((id) =>
                                                        React.cloneElement(blockMap.get(id), {
                                                            'data-block-id': id,
                                                            key: id,
                                                        })
                                                    )}
                                            </div>
                                        </>
                                    )}
                                    <span className="page-number">
                                        Page {currentPage + 1} of {pages.length}
                                    </span>
                                </article>
                            )}
                        </div>
                        <article
                            ref={measure}
                            className={'paper measure-paper ' + layout}
                            style={{ ...multiStyle, height: pageHeight, overflow: 'hidden' }}
                        >
                            {blocks.map((b) => React.cloneElement(b.node, { 'data-block-id': b.id, key: b.id }))}
                        </article>
                    </>
                ) : (
                    <article
                        ref={paper}
                        className={
                            'paper ' + layout + (layout === 'sidebar' && sidebarSide === 'right' ? ' right' : '')
                        }
                        style={singleStyle}
                    >
                        {layout === 'sidebar' ? (
                            <SidebarColumns blocks={blocks} blockMap={blockMap} blockColumns={blockColumns} />
                        ) : (
                            <>
                                <Header d={d} />
                                <div className="resumebody">
                                    {d.summary && (
                                        <section>
                                            <h3>Professional summary</h3>
                                            <p>{d.summary}</p>
                                        </section>
                                    )}
                                    {visible.map((s) => (
                                        <section key={s.id}>
                                            <h3>{s.name}</h3>
                                            {s.items.map((a, i) => (
                                                <Entry key={i} d={d} a={a} />
                                            ))}
                                        </section>
                                    ))}
                                </div>
                            </>
                        )}
                    </article>
                )}
            </div>
        </main>
    );
}
