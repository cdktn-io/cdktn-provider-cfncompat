/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface WaitConditionHandleConfig extends cdktn.TerraformMetaArguments {
  /**
  * Versioned S3 bucket for the signals. Defaults to the provider's `signal_bucket`. Changing it replaces the handle.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle#bucket WaitConditionHandle#bucket}
  */
  readonly bucket?: string;
  /**
  * Requested URL lifetime in seconds, 1-604800 (7 days, the SigV4 maximum, and the default). Changing it replaces the handle.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle#expires_in WaitConditionHandle#expires_in}
  */
  readonly expiresIn?: number;
  /**
  * Any string; a change replaces the handle and so mints a new URL. Set it to a hash of the target's create-only properties so that a target replacement also renews its handle.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle#generation WaitConditionHandle#generation}
  */
  readonly generation?: string;
  /**
  * Prefix for the key, which is `<key_prefix>cfncompat/signals/<uuid>/until-<expires_at>` (`expires_at` as `20060102T150405Z`). Changing it replaces the handle.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle#key_prefix WaitConditionHandle#key_prefix}
  */
  readonly keyPrefix?: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle cfncompat_wait_condition_handle}
*/
export class WaitConditionHandle extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "cfncompat_wait_condition_handle";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a WaitConditionHandle resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the WaitConditionHandle to import
  * @param importFromId The id of the existing WaitConditionHandle that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the WaitConditionHandle to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "cfncompat_wait_condition_handle", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle cfncompat_wait_condition_handle} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options WaitConditionHandleConfig = {}
  */
  public constructor(scope: Construct, id: string, config: WaitConditionHandleConfig = {}) {
    super(scope, id, {
      terraformResourceType: 'cfncompat_wait_condition_handle',
      terraformGeneratorMetadata: {
        providerName: 'cfncompat',
        providerVersion: '0.4.0',
        providerVersionConstraint: '~> 0.1'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._bucket = config.bucket;
    this._expiresIn = config.expiresIn;
    this._generation = config.generation;
    this._keyPrefix = config.keyPrefix;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // bucket - computed: true, optional: true, required: false
  private _bucket?: string; 
  public get bucket() {
    return this.getStringAttribute('bucket');
  }
  public set bucket(value: string) {
    this._bucket = value;
  }
  public resetBucket() {
    this._bucket = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bucketInput() {
    return this._bucket;
  }

  // expires_at - computed: true, optional: false, required: false
  public get expiresAt() {
    return this.getStringAttribute('expires_at');
  }

  // expires_in - computed: true, optional: true, required: false
  private _expiresIn?: number; 
  public get expiresIn() {
    return this.getNumberAttribute('expires_in');
  }
  public set expiresIn(value: number) {
    this._expiresIn = value;
  }
  public resetExpiresIn() {
    this._expiresIn = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get expiresInInput() {
    return this._expiresIn;
  }

  // generation - computed: false, optional: true, required: false
  private _generation?: string; 
  public get generation() {
    return this.getStringAttribute('generation');
  }
  public set generation(value: string) {
    this._generation = value;
  }
  public resetGeneration() {
    this._generation = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get generationInput() {
    return this._generation;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // key - computed: true, optional: false, required: false
  public get key() {
    return this.getStringAttribute('key');
  }

  // key_prefix - computed: false, optional: true, required: false
  private _keyPrefix?: string; 
  public get keyPrefix() {
    return this.getStringAttribute('key_prefix');
  }
  public set keyPrefix(value: string) {
    this._keyPrefix = value;
  }
  public resetKeyPrefix() {
    this._keyPrefix = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get keyPrefixInput() {
    return this._keyPrefix;
  }

  // url - computed: true, optional: false, required: false
  public get url() {
    return this.getStringAttribute('url');
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      bucket: cdktn.stringToTerraform(this._bucket),
      expires_in: cdktn.numberToTerraform(this._expiresIn),
      generation: cdktn.stringToTerraform(this._generation),
      key_prefix: cdktn.stringToTerraform(this._keyPrefix),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      bucket: {
        value: cdktn.stringToHclTerraform(this._bucket),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      expires_in: {
        value: cdktn.numberToHclTerraform(this._expiresIn),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      generation: {
        value: cdktn.stringToHclTerraform(this._generation),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      key_prefix: {
        value: cdktn.stringToHclTerraform(this._keyPrefix),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
