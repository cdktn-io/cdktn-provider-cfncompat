/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface WaitConditionConfig extends cdktn.TerraformMetaArguments {
  /**
  * `cfncompat_wait_condition_handle.<name>.id`. The id's key records when the handle's URL expires; Create errors before waiting when that is earlier than the end of the timeout, and names both times. Changing it replaces the wait.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#handle_id WaitCondition#handle_id}
  */
  readonly handleId: string;
  /**
  * CloudFormation `Count`: SUCCESS signals required, at least 1. Defaults to 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#signal_count WaitCondition#signal_count}
  */
  readonly signalCount?: number;
  /**
  * The resource whose CreationPolicy this is. Omit for a plain WaitCondition. Adding, removing or changing `type` or `id` replaces the wait.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#target WaitCondition#target}
  */
  readonly target?: WaitConditionTarget;
  /**
  * Seconds to wait, 1-43200 (CloudFormation's 12-hour maximum). Defaults to 300 (`PT5M`, the CreationPolicy default).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#timeout WaitCondition#timeout}
  */
  readonly timeout?: number;
}
export interface WaitConditionTarget {
  /**
  * Instance id, or Auto Scaling group name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#id WaitCondition#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id: string;
  /**
  * Auto Scaling groups only: `AutoScalingCreationPolicy.MinSuccessfulInstancesPercent`, 0-100, default 100. Success needs the smallest number of signals whose share of `signal_count`, rounded to a tenth of a percent, reaches it (5 instances at 50 need 3). FAILURE signals fail the wait only once success is impossible. The AWS docs do not state this, but CloudFormation did it in a comparison run (RFC 008 section 5).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#min_successful_instances_percent WaitCondition#min_successful_instances_percent}
  */
  readonly minSuccessfulInstancesPercent?: number;
  /**
  * `AWS::EC2::Instance` or `AWS::AutoScaling::AutoScalingGroup`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#type WaitCondition#type}
  */
  readonly type: string;
}

export function waitConditionTargetToTerraform(struct?: WaitConditionTarget | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    id: cdktn.stringToTerraform(struct!.id),
    min_successful_instances_percent: cdktn.numberToTerraform(struct!.minSuccessfulInstancesPercent),
    type: cdktn.stringToTerraform(struct!.type),
  }
}


export function waitConditionTargetToHclTerraform(struct?: WaitConditionTarget | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    id: {
      value: cdktn.stringToHclTerraform(struct!.id),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    min_successful_instances_percent: {
      value: cdktn.numberToHclTerraform(struct!.minSuccessfulInstancesPercent),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    type: {
      value: cdktn.stringToHclTerraform(struct!.type),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WaitConditionTargetOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WaitConditionTarget | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._id !== undefined) {
      hasAnyValues = true;
      internalValueResult.id = this._id;
    }
    if (this._minSuccessfulInstancesPercent !== undefined) {
      hasAnyValues = true;
      internalValueResult.minSuccessfulInstancesPercent = this._minSuccessfulInstancesPercent;
    }
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WaitConditionTarget | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._id = undefined;
      this._minSuccessfulInstancesPercent = undefined;
      this._type = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._id = value.id;
      this._minSuccessfulInstancesPercent = value.minSuccessfulInstancesPercent;
      this._type = value.type;
    }
  }

  // id - computed: false, optional: false, required: true
  private _id?: string; 
  public get id() {
    return this.getStringAttribute('id');
  }
  public set id(value: string) {
    this._id = value;
  }
  // Temporarily expose input value. Use with caution.
  public get idInput() {
    return this._id;
  }

  // min_successful_instances_percent - computed: false, optional: true, required: false
  private _minSuccessfulInstancesPercent?: number; 
  public get minSuccessfulInstancesPercent() {
    return this.getNumberAttribute('min_successful_instances_percent');
  }
  public set minSuccessfulInstancesPercent(value: number) {
    this._minSuccessfulInstancesPercent = value;
  }
  public resetMinSuccessfulInstancesPercent() {
    this._minSuccessfulInstancesPercent = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minSuccessfulInstancesPercentInput() {
    return this._minSuccessfulInstancesPercent;
  }

  // type - computed: false, optional: false, required: true
  private _type?: string; 
  public get type() {
    return this.getStringAttribute('type');
  }
  public set type(value: string) {
    this._type = value;
  }
  // Temporarily expose input value. Use with caution.
  public get typeInput() {
    return this._type;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition cfncompat_wait_condition}
*/
export class WaitCondition extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "cfncompat_wait_condition";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a WaitCondition resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the WaitCondition to import
  * @param importFromId The id of the existing WaitCondition that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the WaitCondition to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "cfncompat_wait_condition", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition cfncompat_wait_condition} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options WaitConditionConfig
  */
  public constructor(scope: Construct, id: string, config: WaitConditionConfig) {
    super(scope, id, {
      terraformResourceType: 'cfncompat_wait_condition',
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
    this._handleId = config.handleId;
    this._signalCount = config.signalCount;
    this._target.internalValue = config.target;
    this._timeout = config.timeout;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // data - computed: true, optional: false, required: false
  public get data() {
    return this.getStringAttribute('data');
  }

  // handle_id - computed: false, optional: false, required: true
  private _handleId?: string; 
  public get handleId() {
    return this.getStringAttribute('handle_id');
  }
  public set handleId(value: string) {
    this._handleId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get handleIdInput() {
    return this._handleId;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // signal_count - computed: true, optional: true, required: false
  private _signalCount?: number; 
  public get signalCount() {
    return this.getNumberAttribute('signal_count');
  }
  public set signalCount(value: number) {
    this._signalCount = value;
  }
  public resetSignalCount() {
    this._signalCount = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get signalCountInput() {
    return this._signalCount;
  }

  // success_count - computed: true, optional: false, required: false
  public get successCount() {
    return this.getNumberAttribute('success_count');
  }

  // target - computed: false, optional: true, required: false
  private _target = new WaitConditionTargetOutputReference(this, "target");
  public get target() {
    return this._target;
  }
  public putTarget(value: WaitConditionTarget) {
    this._target.internalValue = value;
  }
  public resetTarget() {
    this._target.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get targetInput() {
    return this._target.internalValue;
  }

  // timeout - computed: true, optional: true, required: false
  private _timeout?: number; 
  public get timeout() {
    return this.getNumberAttribute('timeout');
  }
  public set timeout(value: number) {
    this._timeout = value;
  }
  public resetTimeout() {
    this._timeout = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeoutInput() {
    return this._timeout;
  }

  // unique_ids - computed: true, optional: false, required: false
  public get uniqueIds() {
    return this.getListAttribute('unique_ids');
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      handle_id: cdktn.stringToTerraform(this._handleId),
      signal_count: cdktn.numberToTerraform(this._signalCount),
      target: waitConditionTargetToTerraform(this._target.internalValue),
      timeout: cdktn.numberToTerraform(this._timeout),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      handle_id: {
        value: cdktn.stringToHclTerraform(this._handleId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      signal_count: {
        value: cdktn.numberToHclTerraform(this._signalCount),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      target: {
        value: waitConditionTargetToHclTerraform(this._target.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "WaitConditionTarget",
      },
      timeout: {
        value: cdktn.numberToHclTerraform(this._timeout),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
