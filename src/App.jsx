import React, { useState, useEffect, useRef } from 'react';
import { templates } from './data/templates';
import { initial, clone, uid, load } from './data/initialData';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ResumePreview from './components/ResumePreview';
function App() {
    const [d, set] = useState(load),
        [tab, T] = useState('Content'),
        [open, O] = useState('Personal'),
        [zoom, Z] = useState(75),
        [preview, P] = useState(false),
        [notice, N] = useState(''),
        [saved, S] = useState(true),
        [addOpen, AO] = useState(false),
        [sectionName, SN] = useState(''),
        [sectionError, SE] = useState('');
    const file = useRef(),
        photo = useRef();
    useEffect(() => {
        S(false);
        const t = setTimeout(() => {
            try {
                localStorage.setItem('resume-studio-react', JSON.stringify(d));
                S(true);
            } catch {
                N('Local storage is full. Export a backup.');
            }
        }, 400);
        return () => clearTimeout(t);
    }, [d]);
    useEffect(() => {
        if (!addOpen) return;
        const closeOnEscape = (e) => {
            if (e.key === 'Escape') AO(false);
        };
        window.addEventListener('keydown', closeOnEscape);
        return () => window.removeEventListener('keydown', closeOnEscape);
    }, [addOpen]);
    const update = (k, v) => set((p) => ({ ...p, [k]: v }));
    const section = (id, fn) => set((p) => ({ ...p, sections: p.sections.map((s) => (s.id === id ? fn(s) : s)) }));
    const item = (id, i, k, v) =>
        section(id, (s) => ({ ...s, items: s.items.map((a, j) => (i === j ? { ...a, [k]: v } : a)) }));
    const move = (i, dir) =>
        set((p) => {
            const a = [...p.sections],
                j = i + dir;
            if (j < 0 || j >= a.length) return p;
            [a[i], a[j]] = [a[j], a[i]];
            return { ...p, sections: a };
        });
    const openAdd = () => {
        SN('');
        SE('');
        AO(true);
    };
    const add = (e) => {
        e.preventDefault();
        const name = sectionName.trim();
        if (!name) {
            SE('Enter a section name.');
            return;
        }
        const id = uid();
        set((p) => ({
            ...p,
            sections: [
                ...p.sections,
                { id, name: name.trim(), visible: true, items: [{ title: '', sub: '', date: '', body: '' }] },
            ],
        }));
        O(id);
        AO(false);
    };
    const choose = (i) => set((p) => ({ ...p, template: i, color: templates[i][2] }));
    function download() {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' }));
        a.download = 'resume-backup.json';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }
    function restore(e) {
        const f = e.target.files[0];
        if (!f) return;
        f.text().then((t) => {
            try {
                const x = JSON.parse(t);
                if (
                    typeof x.name !== 'string' ||
                    !Array.isArray(x.sections) ||
                    x.sections.some((s) => !Array.isArray(s.items))
                )
                    throw Error();
                set({ ...clone(initial), ...x });
                N('Backup restored');
            } catch {
                N('Invalid backup file');
            }
        });
        e.target.value = '';
    }
    function image(e) {
        const f = e.target.files[0];
        if (!f) return;
        if (f.size > 1500000) {
            N('Choose an image under 1.5 MB');
            return;
        }
        const r = new FileReader();
        r.onload = () => update('photo', r.result);
        r.readAsDataURL(f);
    }
    const field = (label, k, type = 'text') => (
        <label>
            {label}
            <input type={type} value={d[k]} onChange={(e) => update(k, e.target.value)} />
        </label>
    );
    const visible = d.sections.filter((s) => s.visible && s.items.some((i) => i.title || i.body || i.sub));
    const complete = [
        d.name,
        d.role,
        d.email,
        d.summary,
        ...['Experience', 'Education', 'Skills'].map((n) => visible.some((s) => s.name === n)),
    ].filter(Boolean).length;
    const layout = templates[d.template]?.[1] || 'classic';
    return (
        <>
            <style>{`@page { size: ${d.format === 'Letter' ? 'letter' : 'A4'}; margin: 0; }`}</style>
            <Header saved={saved} preview={preview} P={P} />
            <div className={'workspace ' + (preview ? 'previewing' : '')}>
                <Sidebar
                    {...{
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
                        add: openAdd,
                        choose,
                        download,
                        file,
                        restore,
                        clone,
                        initial,
                    }}
                />
                <ResumePreview {...{ d, zoom, Z, layout, visible }} />
            </div>
            {addOpen && (
                <div className="modal-backdrop" onMouseDown={() => AO(false)}>
                    <form
                        className="section-modal"
                        onSubmit={add}
                        onMouseDown={(e) => e.stopPropagation()}
                        aria-labelledby="add-section-title"
                    >
                        <h2 id="add-section-title">Add a new section</h2>
                        <p>Give this section a name to add it to your resume.</p>
                        <label>
                            Section name
                            <input
                                autoFocus
                                value={sectionName}
                                onChange={(e) => {
                                    SN(e.target.value);
                                    SE('');
                                }}
                                placeholder="e.g. Achievements"
                            />
                        </label>
                        {sectionError && <small className="form-error">{sectionError}</small>}
                        <div className="modal-actions">
                            <button type="button" onClick={() => AO(false)}>
                                Cancel
                            </button>
                            <button type="submit" className="primary">
                                Add section
                            </button>
                        </div>
                    </form>
                </div>
            )}
            {notice && (
                <div className="toast" onClick={() => N('')}>
                    {notice} ×
                </div>
            )}
        </>
    );
}
export default App;
