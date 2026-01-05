import generateCron from "../services/generateCron.js";
import { dbClient } from "../db/index.js";
import { insert_cron_expression , select_cron_expression } from "../db/query.js";

const scheduleCluster = async (req, res) => {
    try {
        const {
            name,
            type,
            from,
            to,
            frequency,
            startTime,
            endTime,
            days,
            suspended,
            data,
            created_at,
            updated_at,
            created_by,
            updated_by
        } = req.body;


        let onTaskCron;
        let offTaskCron;
        if (frequency === 'once') {
            onTaskCron = generateCron(frequency, from, null);
            offTaskCron = generateCron(frequency, to, null);
        } else {
            onTaskCron = generateCron(frequency, startTime, days);
            offTaskCron = generateCron(frequency, endTime, days);
        }

        const params = [
            name,
            type,
            frequency,
            startTime,
            endTime,
            from,
            to,
            onTaskCron,
            'ON TASK',
            JSON.stringify(days),
            suspended,
            JSON.stringify(data),
            created_at,
            updated_at,
            created_by,
            updated_by,
        ]

        await dbClient.execute(insert_cron_expression, params);

        params[7] = offTaskCron;
        params[8] = 'OFF TASK';

        await dbClient.execute(insert_cron_expression, params);

        return res.status(200).json({
            onTaskCron,
            offTaskCron
        })
    } catch (error) {
        return res.status(500).json({
            error: error?.message
        })
    }
}

const scheduledTasks = async(req,res)=>{
    try {
        const data = await dbClient.query(select_cron_expression);
        return res.status(200).json({data})
    } catch (error) {
         return res.status(500).json({
            error: error?.message
        })
    }
}

export {
    scheduleCluster,
    scheduledTasks
}