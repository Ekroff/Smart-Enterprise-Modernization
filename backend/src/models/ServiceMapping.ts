import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

// Define the ServiceMapping attributes
interface ServiceMappingAttributes {
  id: number;
  old_service: string;
  new_service: string;
  route: string;
}

// Define the ServiceMapping creation attributes (id is optional for creation)
interface ServiceMappingCreationAttributes extends Optional<ServiceMappingAttributes, 'id'> {}

// Define the ServiceMapping model
export class ServiceMapping extends Model<ServiceMappingAttributes, ServiceMappingCreationAttributes>
  implements ServiceMappingAttributes {
  public id!: number;
  public old_service!: string;
  public new_service!: string;
  public route!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// Initialize the model
export function initializeServiceMapping(sequelize: any) {
  ServiceMapping.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      old_service: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      new_service: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      route: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: 'service_mappings',
      timestamps: true,
    }
  );
}