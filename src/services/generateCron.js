const generateCron = (frequency, timeStamp, days) => {
    if (!frequency || !timeStamp) {
        throw new Error("frequency and timeStamp are required to generate cron");
    }

    //convert to date object
    timeStamp = new Date(timeStamp);
    const minuteOfHour = timeStamp.getUTCMinutes();
    const hourOfDay = timeStamp.getUTCHours();

    //assuming for the days array , for days of month -> 1 - 31
    //week days -> 0(sunday) - 6(saturday)

    switch (frequency) {
        case 'once': {
            //in case of once , we should use the minutes ad hours from the from date 
            //also since it is one time , we have to specify the day and month as well
            const dayOfMonth = timeStamp.getUTCDate(); // [1-31]
            const monthOfYear = timeStamp.getUTCMonth() + 1; // [0-11]
            return `${minuteOfHour} ${hourOfDay} ${dayOfMonth} ${monthOfYear} *`;
        }

        case 'daily': {
            //we can just repeat over minute and hour daily
            return `${minuteOfHour} ${hourOfDay} * * *`;
        }

        case 'weekly': {
            //if we dont have days , throw error
            if (!Array.isArray(days) || days.length === 0) {
                throw new Error('days are required to generate cron')
            }

            //check for invalid days
            days.forEach((day) => {
                if (typeof day != "number" || day < 0 || day > 6) {
                    throw new Error('Invalid day of week format');
                }
            })

            return `${minuteOfHour} ${hourOfDay} * * ${days.join(",")}`;
        }

        case 'monthly': {
            //if we dont have days , throw error
            if (!Array.isArray(days) || days.length === 0) {
                throw new Error('days are required to generate cron')
            }

            //check for invalid days
            days.forEach((day) => {
                if (typeof day != "number" || day < 1 || day > 31) {
                    throw new Error('Invalid day of month format');
                }
            })

            return `${minuteOfHour} ${hourOfDay} ${days.join(",")} * *`;
        }

        default: throw new Error('Invalid frequency');
    }
}

export default generateCron;