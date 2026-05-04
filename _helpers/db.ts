import config from '../config.json';
import mysql from 'mysql2/promise';
import { Sequelize } from 'sequelize';
import accountModel from '../accounts/account.model';
import refreshTokenModel from '../accounts/refresh-token.model';
import productModel from '../products/product.model';
import orderModel from '../orders/order.model';
import orderItemModel from '../orders/order-item.model';

const db: any = {};
export default db;

initialize();

async function initialize() {
  const { host, port, user, password, database } = config.database;

  // create db if it doesn't already exist
  const connection = await mysql.createConnection({ host, port, user, password });
  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\`;`);
  await connection.end();

  const sequelize = new Sequelize(database, user, password, {
    dialect: 'mysql',
    host,
    port
  });

  db.Account = accountModel(sequelize);
  db.RefreshToken = refreshTokenModel(sequelize);

  db.Account.hasMany(db.RefreshToken, { onDelete: 'CASCADE' });
  db.RefreshToken.belongsTo(db.Account);

  db.Product = productModel(sequelize);
  db.Order = orderModel(sequelize);
  db.OrderItem = orderItemModel(sequelize);

  // Order -> OrderItem
  db.Order.hasMany(db.OrderItem, { onDelete: 'CASCADE' });
  db.OrderItem.belongsTo(db.Order);

  // Product -> OrderItem
  db.Product.hasMany(db.OrderItem);
  db.OrderItem.belongsTo(db.Product);

  await sequelize.sync();
}