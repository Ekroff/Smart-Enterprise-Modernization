import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

// Define the RouteRule attributes
interface RouteRuleAttributes {
  id: number;
  endpoint: string;
  legacy_target: string;
  new_target: string;
  percent: number;
  status: string;
}

// Define the RouteRule creation attributes (id is optional for creation)
interface RouteRuleCreationAttributes extends Optional<RouteRuleAttributes, 'id'> {}

// Define the RouteRule model
export class RouteRule extends Model<RouteRuleAttributes, RouteRuleCreationAttributes>
  implements RouteRuleAttributes {
  public id!: number;
  public endpoint!: string;
  public legacy_target!: string;
  public new_target!: string;
  public percent!: number;
  public status!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// Initialize the model
export function initializeRouteRule(sequelize: any) {
  RouteRule.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      endpoint: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      legacy_target: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      new_target: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      percent: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      status: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'active',
      },
    },
    {
      sequelize,
      tableName: 'route_rules',
      timestamps: true,
    }
  );
}