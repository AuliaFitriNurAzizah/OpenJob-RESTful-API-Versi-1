exports.shorthands = undefined;

exports.up = (pgm) => {
  pgm.createTable('companies', {
    id: { type: 'varchar(50)', primaryKey: true },
    name: { type: 'varchar(200)', notNull: true },
    description: { type: 'text' },
    industry: { type: 'varchar(100)' },
    location: { type: 'varchar(200)' },
    website: { type: 'text' },
    logo_url: { type: 'text' },
    size: { type: 'varchar(50)' },
    founded_year: { type: 'integer' },
    user_id: { type: 'varchar(50)', references: 'users', onDelete: 'SET NULL' },
    created_at: { type: 'timestamp', notNull: true, default: pgm.func('current_timestamp') },
    updated_at: { type: 'timestamp', notNull: true, default: pgm.func('current_timestamp') },
  });
};

exports.down = (pgm) => {
  pgm.dropTable('companies');
};