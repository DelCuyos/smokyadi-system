import { DataTypes, Sequelize } from 'sequelize';

export default function model(sequelize: Sequelize) {
    const attributes = {
        quantity: { type: DataTypes.INTEGER, allowNull: false },
        price: { type: DataTypes.FLOAT, allowNull: false }
    };

    const options = {
        timestamps: false
    };

    return sequelize.define('OrderItem', attributes, options);
}
