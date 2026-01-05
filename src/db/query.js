const create_cron_expressions_table = `
CREATE TABLE IF NOT EXISTS cron_expressions (
    id CHAR(36) NOT NULL DEFAULT (UUID()),
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL, 
    valid_from VARCHAR(50),
    valid_to VARCHAR(50),
    frequency VARCHAR(20) NOT NULL,
    start_time VARCHAR(50) NOT NULL,
    end_time VARCHAR(50) NOT NULL,
    days JSON,
    suspended BOOLEAN DEFAULT FALSE,
    data JSON,
    created_at VARCHAR(50) NOT NULL,
    updated_at VARCHAR(50),
    created_by VARCHAR(255) NOT NULL,
    updated_by VARCHAR(255),
    cron_expression VARCHAR(100) NOT NULL,
    task_type VARCHAR(100) NOT NULL,   
    PRIMARY KEY (id)
);
`

const insert_cron_expression = `
INSERT INTO cron_expressions (
    name,
    type,
    frequency,
    start_time,
    end_time,
    valid_from,
    valid_to,
    cron_expression,
    task_type,
    days,
    suspended,
    data,
    created_at,
    updated_at,
    created_by,
    updated_by
)
VALUES (
    ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
);
`;


const select_cron_expression = `
SELECT * FROM cron_expressions;
`

export {
    create_cron_expressions_table,
    insert_cron_expression,
    select_cron_expression
}
