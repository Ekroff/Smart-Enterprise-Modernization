import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

// Define the MigrationSession attributes
interface MigrationSessionAttributes {
  id: number;
  module: string;
  status: string;
  created_at: Date;
}

// Define the MigrationSession creation attributes (id is optional for creation)
interface MigrationSessionCreationAttributes extends Optional<MigrationSessionAttributes, 'id'> {}

// Define the MigrationSession model
export class MigrationSession extends Model<MigrationSessionAttributes, MigrationSessionCreationAttributes>
  implements MigrationSessionAttributes {
  public id!: number;
  public module!: string;
  public status!: string;
  public created_at!: Date;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// Initialize the model
export function initializeMigrationSession(sequelize: any) {
  MigrationSession.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      module: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      status: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'pending',
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      tableName: 'migration_sessions',
      timestamps: true,
    }
  );
}