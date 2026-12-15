import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeSpecimenTransfer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chainOfCustodyHash: {
      displayName: 'ChainOfCustodyHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationFacility: {
      displayName: 'DestinationFacility';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    sourceFacility: {
      displayName: 'SourceFacility';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transferAuthorized: {
      displayName: 'TransferAuthorized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    transferTimestamp: {
      displayName: 'TransferTimestamp';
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
   * Completes a specimen transfer between facilities by verifying chain-of-custody integrity and recording the authorization decision.
   */
  export interface Params {
    readonly chainOfCustodyHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationFacility: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sourceFacility: ActionParam.PrimitiveType<'string'>;

    readonly transferAuthorized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly transferTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Completes a specimen transfer between facilities by verifying chain-of-custody integrity and recording the authorization decision.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeSpecimenTransfer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeSpecimenTransfer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Completes a specimen transfer between facilities by verifying chain-of-custody integrity and recording the authorization decision.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [chainOfCustodyHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationFacility
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} sourceFacility
 * @param {ActionParam.PrimitiveType<"boolean">} [transferAuthorized]
 * @param {ActionParam.PrimitiveType<"timestamp">} transferTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeSpecimenTransfer extends ActionDefinition<finalizeSpecimenTransfer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeSpecimenTransfer';
    description: 'Completes a specimen transfer between facilities by verifying chain-of-custody integrity and recording the authorization decision.';
    displayName: 'Finalize Specimen Transfer';
    modifiedEntities: {
      SpecimenTransfer: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeSpecimenTransfer.ParamsDefinition;
    rid: 'ri.action.finalize-specimen-transfer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-specimen-transfer';

    signatures: finalizeSpecimenTransfer.Signatures;
  };
  apiName: 'finalizeSpecimenTransfer';
  type: 'action';
  unsanitizedApiName: 'finalize-specimen-transfer';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeSpecimenTransfer: finalizeSpecimenTransfer = {
  apiName: 'finalizeSpecimenTransfer',
  type: 'action',
  unsanitizedApiName: 'finalize-specimen-transfer',
  osdkMetadata: $osdkMetadata,
};
