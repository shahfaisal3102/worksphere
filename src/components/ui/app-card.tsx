
import {
    Card,
    Text,
    type CardProps,
} from "@mantine/core";

export type AppCardProps = CardProps & {
    title?: string;
    description?: string;
};

export function AppCard({
    title,
    description,
    children,
    padding = "lg",
    radius = "md",
    withBorder = true,
    ...props
}: AppCardProps) {
    return (
        <Card
            padding={padding}
            radius={radius}
            withBorder={withBorder}
            {...props}
        >
            {title && (
                <Text fw={600} size="lg">
                    {title}
                </Text>
            )}

            {description && (
                <Text size="sm" c="dimmed" mt={4}>
                    {description}
                </Text>
            )}

            {children}
        </Card>
    );
}
