import type { ReactNode } from "react";
import { PageHeading } from "../../components/PageHeading";

export function PageHeader(props: { title: ReactNode; description?: ReactNode }) {
    const { title, description } = props;

    return <PageHeading variant="h5" title={title} description={description} className="mb-6" />;
}
