import { DataTypes, Sequelize } from 'sequelize';

export default function model(sequelize: Sequelize) {
    const attributes = {
        name: { type: DataTypes.STRING, allowNull: false },
        brand: { type: DataTypes.STRING, allowNull: false },
        category: { type: DataTypes.STRING, allowNull: false },
        price: { type: DataTypes.FLOAT, allowNull: false },
        emoji: { type: DataTypes.STRING, allowNull: false },
        desc: { type: DataTypes.TEXT, allowNull: true },
        inStock: { type: DataTypes.BOOLEAN, defaultValue: true },
        badge: { type: DataTypes.STRING, allowNull: true },
        stock_quantity: { type: DataTypes.INTEGER, defaultValue: 0, allowNull: false }
    };

    const options = {
        timestamps: true
    };

    return sequelize.define('Product', attributes, options);
}
