import { DataTypes, Sequelize } from 'sequelize';

export default function model(sequelize: Sequelize) {
    const attributes = {
        id: { type: DataTypes.STRING, primaryKey: true },
        customer: { type: DataTypes.STRING, allowNull: false },
        address: { type: DataTypes.STRING, allowNull: false },
        phone: { type: DataTypes.STRING, allowNull: false },
        total: { type: DataTypes.FLOAT, allowNull: false },
        service: { type: DataTypes.STRING, allowNull: false },
        status: { type: DataTypes.STRING, defaultValue: 'pending' },
        time: { type: DataTypes.STRING, allowNull: true },
        urgent: { type: DataTypes.BOOLEAN, defaultValue: false }
    };

    const options = {
        timestamps: true
    };

    return sequelize.define('Order', attributes, options);
}
