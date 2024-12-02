// utils/csvUtils.ts
interface GameData {
    playerId: string;
    gameId: string;
    totalGamesPlayed: number;
    wins: number;
    loses: number;
    winLoseRatio: number;
    totalTimePlayed: { hours: number, minutes: number };
    highestScore: number;
    numberOfMoves: number;
    duration: { minutes: number, seconds: number };
    age: number;
    gender: string;
}

// This is to format nested objects like totalTimePlayed and duration
const formatTimeObject = (timeObject: { hours?: number; minutes: number; seconds?: number }) => {
    const timeParts = [];
    if (timeObject.hours !== undefined) timeParts.push(`${timeObject.hours} hours`);
    if (timeObject.minutes !== undefined) timeParts.push(`${timeObject.minutes} minutes`);
    if (timeObject.seconds !== undefined) timeParts.push(`${timeObject.seconds} seconds`);
    return timeParts.join(' ');
};

export const downloadCSV = (data: GameData[], filename: string) => {

    // This is to extract the headers
    const headers = Object.keys(data[0]);

    // This is to map the data to CSV format
    const csvRows = [
        headers.join(','),
        ...data.map((row) => {
            return headers
                .map((fieldName) => {
                    const value = row[fieldName as keyof GameData]; // Access the value in a type-safe way

                    // This is to handle null or undefined values
                    if (value === null || value === undefined) {
                        return '';
                    }

                    // If value is a nested object (e.g., totalTimePlayed or duration) i should format it as a string
                    if (typeof value === 'object') {
                        return formatTimeObject(value);
                    }

                    // Otherwise, simply return the value as a string
                    return value.toString();
                })
                .join(','); // Join each field in a row with commas
        }),
    ];

    const csvString = csvRows.join('\n');

    // I create a blob with the CSV string and trigger the download
    const blob = new Blob([csvString], {type: 'text/csv'});
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
};
