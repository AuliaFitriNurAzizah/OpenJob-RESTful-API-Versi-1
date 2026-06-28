exports.shorthands = undefined;

exports.up = (pgm) => {
  pgm.createTable('jobs', {
    id: { type: 'varchar(50)', primaryKey: true },
    title: { type: 'varchar(200)', notNull: true },
    description: { type: 'text', notNull: true },
    requirements: { type: 'text' },
    salary_min: { type: 'numeric(15,2)' },
    salary_max: { type: 'numeric(15,2)' },
    location: { type: 'varchar(200)' },
    type: { type: 'varchar(50)' },
    is_active: { type: 'boolean', notNull: true, default: true },
    company_id: { type: 'varchar(50)', notNull: true, references: 'companies', onDelete: 'CASCADE' },
    category_id: { type: 'varchar(50)', references: 'categories', onDelete: 'SET NULL' },
    user_id: { type: 'varchar(50)', references: 'users', onDelete: 'SET NULL' },
    created_at: { type: 'timestamp', notNull: true, default: pgm.func('current_timestamp') },
    updated_at: { type: 'timestamp', notNull: true, default: pgm.func('current_timestamp') },
  });
};

exports.down = (pgm) => {
  pgm.dropTable('jobs');
};