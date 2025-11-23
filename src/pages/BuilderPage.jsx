import React from "react";
import { BuilderComponent, builder } from "@builder.io/react";

builder.init("535ba90869fd4fe282d1f30983db085a");

export default function BuilderPage() {
    return (
        <div className="builder-page-container" style={{ minHeight: '80vh', padding: '20px' }}>
            <BuilderComponent
                model="page"
                contentUrl="/builder-demo"
            />
        </div>
    );
}
