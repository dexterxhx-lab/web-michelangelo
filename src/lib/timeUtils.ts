export const isAlmuerzoTime = (): boolean => {
    const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Bogota',
        hour: 'numeric',
        hour12: false,
    });
    const currentHour = parseInt(formatter.format(new Date()), 10);
    return currentHour >= 11 && currentHour < 15;
};
