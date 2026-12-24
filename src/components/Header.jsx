import React from 'react';
import {
    FileText,
    LayoutGrid,
    Palette,
    Download,
    Plus,
    ChevronUp,
    ChevronDown,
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
export default function Header({ saved, preview, P }) {
    return (
        <header className="top">
            <div className="brand">
                <span className="logo">
                    <FileText size={21} />
                </span>
                <div>
                    <b>Resume Studio</b>
                    <small>Workspace</small>
                </div>
            </div>
            <div className="topactions">
                <span className="status">
                    <Check size={14} /> {saved ? 'Saved locally' : 'Saving…'}
                </span>
                <button onClick={() => P(!preview)}>
                    <Eye size={16} /> {preview ? 'Edit' : 'Preview'}
                </button>
                <button className="primary" onClick={() => window.print()}>
                    <Download size={16} /> Export PDF
                </button>
            </div>
        </header>
    );
}
