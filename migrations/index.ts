import * as migration_20261207_225100_initial_schema from './20261207_225100_initial_schema';
import * as migration_20261221_115924_add_blog_post_structured_fields from './20261221_115924_add_blog_post_structured_fields';
import * as migration_20261221_120454_add_blog_category_options from './20261221_120454_add_blog_category_options';
import * as migration_20261223_195523_add_shipstation_fields from './20261223_195523_add_shipstation_fields';
import * as migration_20261228_010039_payout_request_methods from './20261228_010039_payout_request_methods';

export const migrations = [
  {
    up: migration_20261207_225100_initial_schema.up,
    down: migration_20261207_225100_initial_schema.down,
    name: '20261207_225100_initial_schema',
  },
  {
    up: migration_20261221_115924_add_blog_post_structured_fields.up,
    down: migration_20261221_115924_add_blog_post_structured_fields.down,
    name: '20261221_115924_add_blog_post_structured_fields',
  },
  {
    up: migration_20261221_120454_add_blog_category_options.up,
    down: migration_20261221_120454_add_blog_category_options.down,
    name: '20261221_120454_add_blog_category_options',
  },
  {
    up: migration_20261223_195523_add_shipstation_fields.up,
    down: migration_20261223_195523_add_shipstation_fields.down,
    name: '20261223_195523_add_shipstation_fields',
  },
  {
    up: migration_20261228_010039_payout_request_methods.up,
    down: migration_20261228_010039_payout_request_methods.down,
    name: '20261228_010039_payout_request_methods'
  },
];
