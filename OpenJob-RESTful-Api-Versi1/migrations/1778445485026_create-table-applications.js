exports.shorthands = undefined;

exports.up = (pgm) => {
  pgm.createTable('applications', {
    id: { type: 'varchar(50)', primaryKey: true },
    job_id: { type: 'varchar(50)', notNull: true, references: 'jobs', onDelete: 'CASCADE' },
    user_id: { type: 'varchar(50)', notNull: true, references: 'users', onDelete: 'CASCADE' },
    status: { type: 'varchar(30)', notNull: true, default: 'pending' },
    cover_letter: { type: 'text' },
    resume_url: { type: 'text' },
    notes: { type: 'text' },
    created_at: { type: 'timestamp', notNull: true, default: pgm.func('current_timestamp') },
    updated_at: { type: 'timestamp', notNull: true, default: pgm.func('current_timestamp') },
  });
  pgm.addConstraint('applications', 'unique_user_job_application', 'UNIQUE(job_id, user_id)');
};

exports.down = (pgm) => {
  pgm.dropTable('applications');
};