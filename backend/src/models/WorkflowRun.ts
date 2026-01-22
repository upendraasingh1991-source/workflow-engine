import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export interface WorkflowRunAttributes {
  id: string;
  workflowId: string;
  status: 'success' | 'failed' | 'skipped';
  error?: string;
  context?: any;
  startedAt: Date;
  completedAt?: Date;
}

class WorkflowRun extends Model<WorkflowRunAttributes> implements WorkflowRunAttributes {
  public id!: string;
  public workflowId!: string;
  public status!: 'success' | 'failed' | 'skipped';
  public error?: string;
  public context?: any;
  public startedAt!: Date;
  public completedAt?: Date;
}

WorkflowRun.init({
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  workflowId: { type: DataTypes.STRING(50), allowNull: false },
  status: { type: DataTypes.ENUM('success', 'failed', 'skipped'), allowNull: false },
  error: { type: DataTypes.TEXT, allowNull: true },
  context: { type: DataTypes.JSON, allowNull: true },
  startedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  completedAt: { type: DataTypes.DATE, allowNull: true }
}, {
  sequelize,
  tableName: 'workflow_runs',
  timestamps: false
});

export default WorkflowRun;