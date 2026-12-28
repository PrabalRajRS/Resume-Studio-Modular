import React from 'react';
import {
    FileText,
    LayoutGrid,
    Palette,
    Download,
    Plus,
    ChevronUp,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Eye,
    EyeOff,
    Trash2,
    User,
    Briefcase,
    GraduationCap,
    Code2,
    FolderOpen,
    Award,
    Globe,
    Mail,
    Phone,
    MapPin,
    Check,
    RotateCcw,
    Upload,
    Save,
    Type,
    Image,
    PanelLeft,
    Minus,
} from 'lucide-react';
import { templates } from '../data/templates';
const icons = {
    Experience: Briefcase,
    Education: GraduationCap,
    Skills: Code2,
    Projects: FolderOpen,
    Certifications: Award,
    Languages: Globe,
};
export default function Sidebar({
    tab,
    T,
    d,
    open,
    O,
    complete,
    field,
    photo,
    image,
    update,
    section,
    move,
    item,
    set,
    add,
    choose,
    download,
    file,
    restore,
    clone,
    initial,
}) {
    const padding = { ...initial.pagePadding, ...d.pagePadding };
    const sidebarTemplate = templates[d.template]?.[1] === 'sidebar';
    const setPadding = (k) => (e) => update('pagePadding', { ...padding, [k]: +e.target.value });
    return (
        <aside>
            <nav>
                {[
                    ['Content', FileText],
                    ['Templates', LayoutGrid],
                    ['Design', Palette],
                ].map(([n, I]) => (
                    <button key={n} className={tab === n ? 'active' : ''} onClick={() => T(n)}>
                        <I size={17} />
                        {n}
                    </button>
                ))}
            </nav>
            <div className="panel">
                {tab === 'Content' && (
                    <>
                        <div className="heading">
                            <h2>Resume content</h2>
                            <p>Update details and see changes live.</p>
                        </div>
                        <div className="meter">
                            <div>
                                <b>Profile completeness</b>
                                <span>{Math.round((complete / 7) * 100)}%</span>
                            </div>
                            <div className="track">
                                <i style={{ width: (complete / 7) * 100 + '%' }} />
                            </div>
                            <small>Based on 7 basic fields, not an ATS score.</small>
                        </div>
                        <button className="sectionhead" onClick={() => O(open === 'Personal' ? '' : 'Personal')}>
                            <User size={17} /> Personal details <ChevronDown size={15} />
                        </button>
                        {open === 'Personal' && (
                            <div className="fields">
                                {field('Full name', 'name')}
                                {field('Professional title', 'role')}
                                {field('Email', 'email', 'email')}
                                {field('Phone', 'phone')}
                                {field('Location', 'location')}
                                {field('Website / LinkedIn', 'website')}
                                {sidebarTemplate && (
                                    <div className="column-switch">
                                        <span>Column</span>
                                        <button
                                            type="button"
                                            className={d.headerColumn !== 'right' ? 'active' : ''}
                                            onClick={() => update('headerColumn', 'left')}
                                        >
                                            <ChevronLeft size={15} /> Left
                                        </button>
                                        <button
                                            type="button"
                                            className={d.headerColumn === 'right' ? 'active' : ''}
                                            onClick={() => update('headerColumn', 'right')}
                                        >
                                            Right <ChevronRight size={15} />
                                        </button>
                                    </div>
                                )}
                                <div className="profile-photo-upload">
                                    {d.photo && <img src={d.photo} alt="Profile preview" />}
                                    <label>
                                        Profile picture
                                        <input ref={photo} type="file" accept="image/*" onChange={image} />
                                    </label>
                                </div>
                                {d.photo && (
                                    <button onClick={() => update('photo', '')}>
                                        <Trash2 size={15} /> Remove photo
                                    </button>
                                )}
                                {d.photo && (
                                    <label>
                                        Profile picture size: {d.photoSize || 70} px
                                        <input
                                            type="range"
                                            min="40"
                                            max="140"
                                            value={d.photoSize || 70}
                                            onChange={(e) => update('photoSize', +e.target.value)}
                                        />
                                    </label>
                                )}
                                {!sidebarTemplate && (
                                    <div className="column-switch">
                                        <span>Photo position</span>
                                        <button
                                            type="button"
                                            className={d.photoSide !== 'right' ? 'active' : ''}
                                            onClick={() => update('photoSide', 'left')}
                                        >
                                            <ChevronLeft size={15} /> Left
                                        </button>
                                        <button
                                            type="button"
                                            className={d.photoSide === 'right' ? 'active' : ''}
                                            onClick={() => update('photoSide', 'right')}
                                        >
                                            Right <ChevronRight size={15} />
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                        <button className="sectionhead" onClick={() => O(open === 'Summary' ? '' : 'Summary')}>
                            <FileText size={17} /> Summary <ChevronDown size={15} />
                        </button>
                        {open === 'Summary' && (
                            <div className="fields">
                                <textarea
                                    rows="5"
                                    value={d.summary}
                                    onChange={(e) => update('summary', e.target.value)}
                                />
                                {sidebarTemplate && (
                                    <div className="column-switch">
                                        <span>Column</span>
                                        <button
                                            type="button"
                                            className={d.summaryColumn === 'left' ? 'active' : ''}
                                            onClick={() => update('summaryColumn', 'left')}
                                        >
                                            <ChevronLeft size={15} /> Left
                                        </button>
                                        <button
                                            type="button"
                                            className={d.summaryColumn !== 'left' ? 'active' : ''}
                                            onClick={() => update('summaryColumn', 'right')}
                                        >
                                            Right <ChevronRight size={15} />
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                        {d.sections.map((s, i) => {
                            const I = icons[s.name] || FileText;
                            return (
                                <div className="section" key={s.id}>
                                    <div className="sectionrow">
                                        <button className="sectionhead" onClick={() => O(open === s.id ? '' : s.id)}>
                                            <I size={16} /> {s.name}
                                        </button>
                                        <button
                                            title="Toggle visibility"
                                            onClick={() => section(s.id, (a) => ({ ...a, visible: !a.visible }))}
                                        >
                                            {s.visible ? <Eye size={15} /> : <EyeOff size={15} />}
                                        </button>
                                    </div>
                                    {open === s.id && (
                                        <div className="fields">
                                            <label>
                                                Section name
                                                <input
                                                    value={s.name}
                                                    onChange={(e) =>
                                                        section(s.id, (a) => ({ ...a, name: e.target.value }))
                                                    }
                                                />
                                            </label>
                                            {sidebarTemplate && (
                                                <div className="column-switch">
                                                    <span>Column</span>
                                                    <button
                                                        type="button"
                                                        className={s.column === 'left' ? 'active' : ''}
                                                        onClick={() => section(s.id, (a) => ({ ...a, column: 'left' }))}
                                                    >
                                                        <ChevronLeft size={15} /> Left
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className={s.column !== 'left' ? 'active' : ''}
                                                        onClick={() =>
                                                            section(s.id, (a) => ({ ...a, column: 'right' }))
                                                        }
                                                    >
                                                        Right <ChevronRight size={15} />
                                                    </button>
                                                </div>
                                            )}
                                            <div className="tools">
                                                <button title="Move up" onClick={() => move(i, -1)}>
                                                    <ChevronUp size={15} />
                                                </button>
                                                <button title="Move down" onClick={() => move(i, 1)}>
                                                    <ChevronDown size={15} />
                                                </button>
                                                <button
                                                    title="Delete section"
                                                    onClick={() => {
                                                        if (confirm('Delete this section?'))
                                                            set((p) => ({
                                                                ...p,
                                                                sections: p.sections.filter((a) => a.id !== s.id),
                                                            }));
                                                    }}
                                                >
                                                    <Trash2 size={15} />
                                                </button>
                                            </div>
                                            {s.items.map((a, j) => (
                                                <div className="entry" key={j}>
                                                    {[
                                                        ['Title', 'title'],
                                                        ['Organization / subtitle', 'sub'],
                                                        ['Date', 'date'],
                                                    ].map(([l, k]) => (
                                                        <label key={k}>
                                                            {l}
                                                            <input
                                                                value={a[k] || ''}
                                                                onChange={(e) => item(s.id, j, k, e.target.value)}
                                                            />
                                                        </label>
                                                    ))}
                                                    <label>
                                                        Description
                                                        <textarea
                                                            rows="4"
                                                            value={a.body || ''}
                                                            onChange={(e) => item(s.id, j, 'body', e.target.value)}
                                                        />
                                                    </label>
                                                    <button
                                                        onClick={() =>
                                                            section(s.id, (v) => ({
                                                                ...v,
                                                                items: v.items.filter((_, k) => k !== j),
                                                            }))
                                                        }
                                                    >
                                                        <Trash2 size={14} /> Remove entry
                                                    </button>
                                                </div>
                                            ))}
                                            <button
                                                onClick={() =>
                                                    section(s.id, (a) => ({
                                                        ...a,
                                                        items: [...a.items, { title: '', sub: '', date: '', body: '' }],
                                                    }))
                                                }
                                            >
                                                <Plus size={15} /> Add entry
                                            </button>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                        <button className="wide" onClick={add}>
                            <Plus size={16} /> Add section
                        </button>
                    </>
                )}
                {tab === 'Templates' && (
                    <>
                        <div className="heading">
                            <h2>Template gallery</h2>
                            <p>Switch layouts without losing content.</p>
                        </div>
                        <div className="gallery">
                            {templates.map(([name, kind, c], i) => (
                                <button
                                    key={name}
                                    className={'tile ' + (d.template === i ? 'selected' : '')}
                                    onClick={() => choose(i)}
                                >
                                    <div className={'mini ' + kind} style={{ '--accent': c }}>
                                        <div className="minihead" />
                                        <div className="minibody">
                                            <i />
                                            <i />
                                            <i />
                                            <i />
                                            <i />
                                        </div>
                                    </div>
                                    <b>{name}</b>
                                    <small>
                                        {kind === 'sidebar'
                                            ? 'Two column'
                                            : kind === 'editorial'
                                              ? 'Editorial'
                                              : kind === 'modern'
                                                ? 'Modern'
                                                : kind === 'minimal'
                                                  ? 'Minimal'
                                                  : kind === 'executive'
                                                    ? 'Executive'
                                                    : kind === 'creative'
                                                      ? 'Creative'
                                                      : 'Single column'}
                                    </small>
                                </button>
                            ))}
                        </div>
                    </>
                )}
                {tab === 'Design' && (
                    <>
                        <div className="heading">
                            <h2>Design settings</h2>
                            <p>Customize your document.</p>
                        </div>
                        <div className="fields">
                            <label>
                                Accent color
                                <input type="color" value={d.color} onChange={(e) => update('color', e.target.value)} />
                            </label>
                            <div className="swatches">
                                {['#2563eb', '#0f766e', '#9a3412', '#334155', '#18181b', '#a21caf', '#4338ca'].map(
                                    (c) => (
                                        <button
                                            key={c}
                                            aria-label={'Color ' + c}
                                            style={{ background: c }}
                                            onClick={() => update('color', c)}
                                        />
                                    )
                                )}
                            </div>
                            <label>
                                Font
                                <select value={d.font} onChange={(e) => update('font', e.target.value)}>
                                    {[
                                        'Arial',
                                        'Georgia',
                                        'Verdana',
                                        'Trebuchet MS',
                                        'Times New Roman',
                                        'Courier New',
                                    ].map((f) => (
                                        <option key={f}>{f}</option>
                                    ))}
                                </select>
                            </label>
                            {sidebarTemplate && (
                                <>
                                    <label>
                                        Left column font
                                        <select
                                            value={d.sidebarFont || 'Arial'}
                                            onChange={(e) => update('sidebarFont', e.target.value)}
                                        >
                                            {[
                                                'Arial',
                                                'Georgia',
                                                'Verdana',
                                                'Trebuchet MS',
                                                'Times New Roman',
                                                'Courier New',
                                            ].map((f) => (
                                                <option key={f}>{f}</option>
                                            ))}
                                        </select>
                                    </label>
                                    <label>
                                        Left column text color
                                        <input
                                            type="color"
                                            value={d.sidebarTextColor || '#ffffff'}
                                            onChange={(e) => update('sidebarTextColor', e.target.value)}
                                        />
                                    </label>
                                    <label>
                                        Right column font
                                        <select
                                            value={d.rightColumnFont || 'Arial'}
                                            onChange={(e) => update('rightColumnFont', e.target.value)}
                                        >
                                            {[
                                                'Arial',
                                                'Georgia',
                                                'Verdana',
                                                'Trebuchet MS',
                                                'Times New Roman',
                                                'Courier New',
                                            ].map((f) => (
                                                <option key={f}>{f}</option>
                                            ))}
                                        </select>
                                    </label>
                                    <label>
                                        Right column text color
                                        <input
                                            type="color"
                                            value={d.rightColumnTextColor || '#202938'}
                                            onChange={(e) => update('rightColumnTextColor', e.target.value)}
                                        />
                                    </label>
                                </>
                            )}
                            <label>
                                Body font size: {d.size} pt
                                <input
                                    type="range"
                                    min="9"
                                    max="15"
                                    value={d.size}
                                    onChange={(e) => update('size', +e.target.value)}
                                />
                            </label>
                            <label>
                                Section spacing: {d.spacing} px
                                <input
                                    type="range"
                                    min="4"
                                    max="28"
                                    value={d.spacing}
                                    onChange={(e) => update('spacing', +e.target.value)}
                                />
                            </label>
                            <label>
                                Page size
                                <select value={d.format} onChange={(e) => update('format', e.target.value)}>
                                    <option>A4</option>
                                    <option>Letter</option>
                                </select>
                            </label>
                            <label>
                                Page mode
                                <select
                                    value={d.pageMode || 'single'}
                                    onChange={(e) => update('pageMode', e.target.value)}
                                >
                                    <option value="single">Single page</option>
                                    <option value="multiple">Multiple pages</option>
                                </select>
                            </label>
                            {templates[d.template]?.[1] === 'sidebar' && (
                                <label>
                                    Sidebar side
                                    <select
                                        value={d.sidebarSide || 'left'}
                                        onChange={(e) => update('sidebarSide', e.target.value)}
                                    >
                                        <option value="left">Left column</option>
                                        <option value="right">Right column</option>
                                    </select>
                                </label>
                            )}
                            <details className="padding-settings">
                                <summary>Page padding</summary>
                                <div className="padding-fields">
                                    {[
                                        ['top', 'Top'],
                                        ['right', 'Right'],
                                        ['bottom', 'Bottom'],
                                        ['left', 'Left'],
                                    ].map(([k, l]) => (
                                        <label key={k}>
                                            {l}: {padding[k]} mm
                                            <input
                                                type="range"
                                                min="5"
                                                max="30"
                                                value={padding[k]}
                                                onChange={setPadding(k)}
                                            />
                                        </label>
                                    ))}
                                </div>
                            </details>
                            {[
                                ['icons', 'Contact icons'],
                                ['bold', 'Bold headings'],
                                ['italic', 'Italic subtitles'],
                                ['underline', 'Underline section headings'],
                                ['bullets', 'Bullet multiline descriptions'],
                            ].map(([k, l]) => (
                                <label className="check" key={k}>
                                    <input
                                        type="checkbox"
                                        checked={d[k]}
                                        onChange={(e) => update(k, e.target.checked)}
                                    />
                                    {l}
                                </label>
                            ))}
                        </div>
                    </>
                )}
                <div className="backup">
                    <button onClick={download}>
                        <Save size={15} /> Backup
                    </button>
                    <button onClick={() => file.current.click()}>
                        <Upload size={15} /> Restore
                    </button>
                    <input hidden ref={file} type="file" accept="application/json,.json" onChange={restore} />
                    <button
                        onClick={() => {
                            if (confirm('Reset all content to the sample?')) set(clone(initial));
                        }}
                    >
                        <RotateCcw size={15} /> Reset
                    </button>
                </div>
            </div>
        </aside>
    );
}
