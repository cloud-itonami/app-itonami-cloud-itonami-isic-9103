import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateConservationGovernor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activationTimestamp: {
      displayName: 'ActivationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    auditLedgerActive: {
      displayName: 'AuditLedgerActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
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
    facilityName: {
      displayName: 'FacilityName';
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
    governorRole: {
      displayName: 'GovernorRole';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyVersion: {
      displayName: 'PolicyVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
  };

  /**
   * Activates a new conservation governor for a facility, binding the policy version and enabling the immutable audit ledger.
   */
  export interface Params {
    readonly activationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly auditLedgerActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorRole: ActionParam.PrimitiveType<'string'>;

    readonly policyVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a new conservation governor for a facility, binding the policy version and enabling the immutable audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateConservationGovernor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateConservationGovernor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a new conservation governor for a facility, binding the policy version and enabling the immutable audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} activationTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [auditLedgerActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorRole
 * @param {ActionParam.PrimitiveType<"string">} [policyVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateConservationGovernor extends ActionDefinition<activateConservationGovernor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateConservationGovernor';
    description: 'Activates a new conservation governor for a facility, binding the policy version and enabling the immutable audit ledger.';
    displayName: 'Activate Conservation Governor';
    modifiedEntities: {
      ConservationGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: activateConservationGovernor.ParamsDefinition;
    rid: 'ri.action.activate-conservation-governor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-conservation-governor';

    signatures: activateConservationGovernor.Signatures;
  };
  apiName: 'activateConservationGovernor';
  type: 'action';
  unsanitizedApiName: 'activate-conservation-governor';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateConservationGovernor: activateConservationGovernor = {
  apiName: 'activateConservationGovernor',
  type: 'action',
  unsanitizedApiName: 'activate-conservation-governor',
  osdkMetadata: $osdkMetadata,
};
