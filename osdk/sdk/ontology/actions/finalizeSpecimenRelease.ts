import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeSpecimenRelease {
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
    monitoringDurationDays: {
      displayName: 'MonitoringDurationDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    postReleaseMonitoring: {
      displayName: 'PostReleaseMonitoring';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    releaseAuthorized: {
      displayName: 'ReleaseAuthorized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    releaseLocation: {
      displayName: 'ReleaseLocation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    releaseTimestamp: {
      displayName: 'ReleaseTimestamp';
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
  };

  /**
   * Completes a specimen release event by confirming release location, authorization status, and post-release monitoring requirements.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly monitoringDurationDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly postReleaseMonitoring: ActionParam.PrimitiveType<'boolean'>;

    readonly releaseAuthorized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly releaseLocation: ActionParam.PrimitiveType<'string'>;

    readonly releaseTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Completes a specimen release event by confirming release location, authorization status, and post-release monitoring requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeSpecimenRelease.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeSpecimenRelease.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Completes a specimen release event by confirming release location, authorization status, and post-release monitoring requirements.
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
 * @param {ActionParam.PrimitiveType<"integer">} [monitoringDurationDays]
 * @param {ActionParam.PrimitiveType<"boolean">} postReleaseMonitoring
 * @param {ActionParam.PrimitiveType<"boolean">} [releaseAuthorized]
 * @param {ActionParam.PrimitiveType<"string">} releaseLocation
 * @param {ActionParam.PrimitiveType<"timestamp">} releaseTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeSpecimenRelease extends ActionDefinition<finalizeSpecimenRelease.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeSpecimenRelease';
    description: 'Completes a specimen release event by confirming release location, authorization status, and post-release monitoring requirements.';
    displayName: 'Finalize Specimen Release';
    modifiedEntities: {
      SpecimenRelease: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeSpecimenRelease.ParamsDefinition;
    rid: 'ri.action.finalize-specimen-release';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-specimen-release';

    signatures: finalizeSpecimenRelease.Signatures;
  };
  apiName: 'finalizeSpecimenRelease';
  type: 'action';
  unsanitizedApiName: 'finalize-specimen-release';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeSpecimenRelease: finalizeSpecimenRelease = {
  apiName: 'finalizeSpecimenRelease',
  type: 'action',
  unsanitizedApiName: 'finalize-specimen-release',
  osdkMetadata: $osdkMetadata,
};
