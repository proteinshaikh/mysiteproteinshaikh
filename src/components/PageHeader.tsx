import React, { JSX } from 'react';

export default function PageHeader({ title, children }: { title: string; children?: React.ReactNode }): JSX.Element {
    return (
        <header className="page-header">
            <div className="wrap">
                <h1>{title}</h1>
                {children && <p>{children}</p>}
            </div>
        </header>
    );
}
