import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export interface WorkflowAttributes {
  id: string;
  name: string;
  enabled: boolean;
  trigger: { type: string; path: string };
  steps: any[];
}

class Workflow extends Model<WorkflowAttributes> implements WorkflowAttributes {
  public id!: string;
  public name!: string;
  public enabled!: boolean;
  public trigger!: { type: string; path: string };
  public steps!: any[];
}

Workflow.init({
  id: { type: DataTypes.STRING(50), primaryKey: true },
  name: { type: DataTypes.STRING(255), allowNull: false },
  enabled: { type: DataTypes.BOOLEAN, defaultValue: true },
  trigger: { type: DataTypes.JSON, allowNull: false },
  steps: { type: DataTypes.JSON, defaultValue: [] }
}, {
  sequelize,
  tableName: 'workflows'
});

export default Workflow;