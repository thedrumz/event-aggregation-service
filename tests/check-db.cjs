/* global process */
if (process.env.DB_DATABASE !== 'events_test') {
  throw new Error(
    'Tests truncate events. Use a disposable events_test database.'
  );
}
