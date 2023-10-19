export function convert_date (d = new Date()) {
    const date = new Date(d);
    const formattedDate = date.toLocaleString('en-US', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true });
    return formattedDate;
}