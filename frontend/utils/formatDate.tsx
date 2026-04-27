export const formatDate = (date: string) => {
    const d = new Date(date);

    return {
        weekday: d.toLocaleDateString("en-US", { weekday: "long" }),
        full: d.toLocaleDateString("en-US", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        }),
            time: d.toLocaleDateString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
        }),
    };
};