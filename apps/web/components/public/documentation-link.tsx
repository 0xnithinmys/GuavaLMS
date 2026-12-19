interface DocumentationLinkProps {
    text?: string;
    path: string;
}

// External documentation links are intentionally not rendered.
export default function DocumentationLink(_props: DocumentationLinkProps) {
    return null;
}
