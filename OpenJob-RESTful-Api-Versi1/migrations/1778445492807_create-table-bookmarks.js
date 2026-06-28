exports.shorthands = undefined;

exports.up = (pgm) => {
  pgm.createTable('bookmarks', {
    id: { type: 'varchar(50)', primaryKey: true },
    job_id: { type: 'varchar(50)', notNull: true, references: 'jobs', onDelete: 'CASCADE' },
    user_id: { type: 'varchar(50)', notNull: true, references: 'users', onDelete: 'CASCADE' },
    created_at: { type: 'timestamp', notNull: true, default: pgm.func('current_timestamp') },
  });
  pgm.addConstraint('bookmarks', 'unique_user_job_bookmark', 'UNIQUE(job_id, user_id)');
};

exports.down = (pgm) => {
  pgm.dropTable('bookmarks');
};