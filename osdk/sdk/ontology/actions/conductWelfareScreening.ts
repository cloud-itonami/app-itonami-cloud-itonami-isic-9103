import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductWelfareScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningPassed: {
      displayName: 'ScreeningPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    screeningProtocol: {
      displayName: 'ScreeningProtocol';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningTimestamp: {
      displayName: 'ScreeningTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    veterinaryNotes: {
      displayName: 'VeterinaryNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    welfareScore: {
      displayName: 'WelfareScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Initiates and records a welfare or plant-health screening against the applicable protocol, computing the composite welfare score.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly screeningPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly screeningProtocol: ActionParam.PrimitiveType<'string'>;

    readonly screeningTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly veterinaryNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly welfareScore: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates and records a welfare or plant-health screening against the applicable protocol, computing the composite welfare score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductWelfareScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductWelfareScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates and records a welfare or plant-health screening against the applicable protocol, computing the composite welfare score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [screeningPassed]
 * @param {ActionParam.PrimitiveType<"string">} screeningProtocol
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [veterinaryNotes]
 * @param {ActionParam.PrimitiveType<"double">} welfareScore
 */
export interface conductWelfareScreening extends ActionDefinition<conductWelfareScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductWelfareScreening';
    description: 'Initiates and records a welfare or plant-health screening against the applicable protocol, computing the composite welfare score.';
    displayName: 'Conduct Welfare Screening';
    modifiedEntities: {
      WelfareScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: conductWelfareScreening.ParamsDefinition;
    rid: 'ri.action.conduct-welfare-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-welfare-screening';

    signatures: conductWelfareScreening.Signatures;
  };
  apiName: 'conductWelfareScreening';
  type: 'action';
  unsanitizedApiName: 'conduct-welfare-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductWelfareScreening: conductWelfareScreening = {
  apiName: 'conductWelfareScreening',
  type: 'action',
  unsanitizedApiName: 'conduct-welfare-screening',
  osdkMetadata: $osdkMetadata,
};
