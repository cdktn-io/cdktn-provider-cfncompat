/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface AutoscalingUpdatePolicyConfig extends cdktn.TerraformMetaArguments {
  /**
  * Name of the Auto Scaling group to roll. Changing it replaces this resource (no roll).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#auto_scaling_group_name AutoscalingUpdatePolicy#auto_scaling_group_name}
  */
  readonly autoScalingGroupName: string;
  /**
  * CloudFormation `AutoScalingInstanceRefresh`, passed through with CloudFormation's defaults sent explicitly (they differ from the API's). Exactly one of `rolling_update` and `instance_refresh`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#instance_refresh AutoscalingUpdatePolicy#instance_refresh}
  */
  readonly instanceRefresh?: AutoscalingUpdatePolicyInstanceRefresh;
  /**
  * The launch template the group should run, passed as the refresh's desired configuration. Exactly one of `launch_template_id` and `launch_template_name`. Conflicts with `mixed_instances_policy_json`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#launch_template AutoscalingUpdatePolicy#launch_template}
  */
  readonly launchTemplate?: AutoscalingUpdatePolicyLaunchTemplate;
  /**
  * The group's `MixedInstancesPolicy` in CloudFormation's shape, as JSON (`jsonencode`), passed as the refresh's desired configuration. Launch template versions in it follow the same rules as `launch_template.version`. Conflicts with `launch_template`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#mixed_instances_policy_json AutoscalingUpdatePolicy#mixed_instances_policy_json}
  */
  readonly mixedInstancesPolicyJson?: string;
  /**
  * CloudFormation `AutoScalingRollingUpdate`, translated at apply time into instance refresh preferences against the group's live desired capacity. Exactly one of `rolling_update` and `instance_refresh`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#rolling_update AutoscalingUpdatePolicy#rolling_update}
  */
  readonly rollingUpdate?: AutoscalingUpdatePolicyRollingUpdate;
  /**
  * Seconds to wait for the refresh, 1-129600. Defaults to 129600 (36 hours, CloudFormation's bound). On expiry the refresh is rolled back (or cancelled) and the apply fails.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#timeout AutoscalingUpdatePolicy#timeout}
  */
  readonly timeout?: number;
  /**
  * The CloudFormation roll-trigger properties of the group rendered as strings (for RollingUpdate: launch configuration, launch template, subnets, placement group; for InstanceRefresh also the mixed instances policy and availability zones). A change in any value rolls the group. With `rolling_update`, skip matching is used only when `launch_template` is the sole changed key: any other changed key replaces every instance, as CloudFormation does.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#triggers AutoscalingUpdatePolicy#triggers}
  */
  readonly triggers: { [key: string]: string };
}
export interface AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification {
  /**
  * Alarm names, at most 10.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#alarms AutoscalingUpdatePolicy#alarms}
  */
  readonly alarms?: string[];
}

export function autoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationToTerraform(struct?: AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    alarms: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.alarms),
  }
}


export function autoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationToHclTerraform(struct?: AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    alarms: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.alarms),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._alarms !== undefined) {
      hasAnyValues = true;
      internalValueResult.alarms = this._alarms;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._alarms = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._alarms = value.alarms;
    }
  }

  // alarms - computed: false, optional: true, required: false
  private _alarms?: string[]; 
  public get alarms() {
    return this.getListAttribute('alarms');
  }
  public set alarms(value: string[]) {
    this._alarms = value;
  }
  public resetAlarms() {
    this._alarms = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get alarmsInput() {
    return this._alarms;
  }
}
export interface AutoscalingUpdatePolicyInstanceRefreshPreferences {
  /**
  * CloudWatch alarms that fail the refresh (and so roll it back) when they go into ALARM.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#alarm_specification AutoscalingUpdatePolicy#alarm_specification}
  */
  readonly alarmSpecification?: AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification;
  /**
  * Seconds. Defaults to 0.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#bake_time AutoscalingUpdatePolicy#bake_time}
  */
  readonly bakeTime?: number;
  /**
  * Seconds; requires `checkpoint_percentages`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#checkpoint_delay AutoscalingUpdatePolicy#checkpoint_delay}
  */
  readonly checkpointDelay?: number;
  /**
  * Strictly ascending, 1-100.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#checkpoint_percentages AutoscalingUpdatePolicy#checkpoint_percentages}
  */
  readonly checkpointPercentages?: number[];
  /**
  * Seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#instance_warmup AutoscalingUpdatePolicy#instance_warmup}
  */
  readonly instanceWarmup?: number;
  /**
  * 100-200, at most 100 above `min_healthy_percentage`, which it requires.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#max_healthy_percentage AutoscalingUpdatePolicy#max_healthy_percentage}
  */
  readonly maxHealthyPercentage?: number;
  /**
  * 0-100. When neither healthy percentage is set, both come from the group's instance maintenance policy, else 100/110 (`Rolling`) or 90/100 (`ReplaceRootVolume`).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#min_healthy_percentage AutoscalingUpdatePolicy#min_healthy_percentage}
  */
  readonly minHealthyPercentage?: number;
  /**
  * `Refresh`, `Ignore` or `Wait`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#scale_in_protected_instances AutoscalingUpdatePolicy#scale_in_protected_instances}
  */
  readonly scaleInProtectedInstances?: string;
  /**
  * Defaults to `true` (CloudFormation's default; the API's is `false`).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#skip_matching AutoscalingUpdatePolicy#skip_matching}
  */
  readonly skipMatching?: boolean | cdktn.IResolvable;
  /**
  * `Terminate`, `Ignore` or `Wait`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#standby_instances AutoscalingUpdatePolicy#standby_instances}
  */
  readonly standbyInstances?: string;
}

export function autoscalingUpdatePolicyInstanceRefreshPreferencesToTerraform(struct?: AutoscalingUpdatePolicyInstanceRefreshPreferences | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    alarm_specification: autoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationToTerraform(struct!.alarmSpecification),
    bake_time: cdktn.numberToTerraform(struct!.bakeTime),
    checkpoint_delay: cdktn.numberToTerraform(struct!.checkpointDelay),
    checkpoint_percentages: cdktn.listMapper(cdktn.numberToTerraform, false)(struct!.checkpointPercentages),
    instance_warmup: cdktn.numberToTerraform(struct!.instanceWarmup),
    max_healthy_percentage: cdktn.numberToTerraform(struct!.maxHealthyPercentage),
    min_healthy_percentage: cdktn.numberToTerraform(struct!.minHealthyPercentage),
    scale_in_protected_instances: cdktn.stringToTerraform(struct!.scaleInProtectedInstances),
    skip_matching: cdktn.booleanToTerraform(struct!.skipMatching),
    standby_instances: cdktn.stringToTerraform(struct!.standbyInstances),
  }
}


export function autoscalingUpdatePolicyInstanceRefreshPreferencesToHclTerraform(struct?: AutoscalingUpdatePolicyInstanceRefreshPreferences | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    alarm_specification: {
      value: autoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationToHclTerraform(struct!.alarmSpecification),
      isBlock: true,
      type: "struct",
      storageClassType: "AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification",
    },
    bake_time: {
      value: cdktn.numberToHclTerraform(struct!.bakeTime),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    checkpoint_delay: {
      value: cdktn.numberToHclTerraform(struct!.checkpointDelay),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    checkpoint_percentages: {
      value: cdktn.listMapperHcl(cdktn.numberToHclTerraform, false)(struct!.checkpointPercentages),
      isBlock: false,
      type: "list",
      storageClassType: "numberList",
    },
    instance_warmup: {
      value: cdktn.numberToHclTerraform(struct!.instanceWarmup),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    max_healthy_percentage: {
      value: cdktn.numberToHclTerraform(struct!.maxHealthyPercentage),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    min_healthy_percentage: {
      value: cdktn.numberToHclTerraform(struct!.minHealthyPercentage),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    scale_in_protected_instances: {
      value: cdktn.stringToHclTerraform(struct!.scaleInProtectedInstances),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    skip_matching: {
      value: cdktn.booleanToHclTerraform(struct!.skipMatching),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    standby_instances: {
      value: cdktn.stringToHclTerraform(struct!.standbyInstances),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): AutoscalingUpdatePolicyInstanceRefreshPreferences | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._alarmSpecification?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.alarmSpecification = this._alarmSpecification?.internalValue;
    }
    if (this._bakeTime !== undefined) {
      hasAnyValues = true;
      internalValueResult.bakeTime = this._bakeTime;
    }
    if (this._checkpointDelay !== undefined) {
      hasAnyValues = true;
      internalValueResult.checkpointDelay = this._checkpointDelay;
    }
    if (this._checkpointPercentages !== undefined) {
      hasAnyValues = true;
      internalValueResult.checkpointPercentages = this._checkpointPercentages;
    }
    if (this._instanceWarmup !== undefined) {
      hasAnyValues = true;
      internalValueResult.instanceWarmup = this._instanceWarmup;
    }
    if (this._maxHealthyPercentage !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxHealthyPercentage = this._maxHealthyPercentage;
    }
    if (this._minHealthyPercentage !== undefined) {
      hasAnyValues = true;
      internalValueResult.minHealthyPercentage = this._minHealthyPercentage;
    }
    if (this._scaleInProtectedInstances !== undefined) {
      hasAnyValues = true;
      internalValueResult.scaleInProtectedInstances = this._scaleInProtectedInstances;
    }
    if (this._skipMatching !== undefined) {
      hasAnyValues = true;
      internalValueResult.skipMatching = this._skipMatching;
    }
    if (this._standbyInstances !== undefined) {
      hasAnyValues = true;
      internalValueResult.standbyInstances = this._standbyInstances;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AutoscalingUpdatePolicyInstanceRefreshPreferences | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._alarmSpecification.internalValue = undefined;
      this._bakeTime = undefined;
      this._checkpointDelay = undefined;
      this._checkpointPercentages = undefined;
      this._instanceWarmup = undefined;
      this._maxHealthyPercentage = undefined;
      this._minHealthyPercentage = undefined;
      this._scaleInProtectedInstances = undefined;
      this._skipMatching = undefined;
      this._standbyInstances = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._alarmSpecification.internalValue = value.alarmSpecification;
      this._bakeTime = value.bakeTime;
      this._checkpointDelay = value.checkpointDelay;
      this._checkpointPercentages = value.checkpointPercentages;
      this._instanceWarmup = value.instanceWarmup;
      this._maxHealthyPercentage = value.maxHealthyPercentage;
      this._minHealthyPercentage = value.minHealthyPercentage;
      this._scaleInProtectedInstances = value.scaleInProtectedInstances;
      this._skipMatching = value.skipMatching;
      this._standbyInstances = value.standbyInstances;
    }
  }

  // alarm_specification - computed: false, optional: true, required: false
  private _alarmSpecification = new AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference(this, "alarm_specification");
  public get alarmSpecification() {
    return this._alarmSpecification;
  }
  public putAlarmSpecification(value: AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification) {
    this._alarmSpecification.internalValue = value;
  }
  public resetAlarmSpecification() {
    this._alarmSpecification.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get alarmSpecificationInput() {
    return this._alarmSpecification.internalValue;
  }

  // bake_time - computed: false, optional: true, required: false
  private _bakeTime?: number; 
  public get bakeTime() {
    return this.getNumberAttribute('bake_time');
  }
  public set bakeTime(value: number) {
    this._bakeTime = value;
  }
  public resetBakeTime() {
    this._bakeTime = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bakeTimeInput() {
    return this._bakeTime;
  }

  // checkpoint_delay - computed: false, optional: true, required: false
  private _checkpointDelay?: number; 
  public get checkpointDelay() {
    return this.getNumberAttribute('checkpoint_delay');
  }
  public set checkpointDelay(value: number) {
    this._checkpointDelay = value;
  }
  public resetCheckpointDelay() {
    this._checkpointDelay = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get checkpointDelayInput() {
    return this._checkpointDelay;
  }

  // checkpoint_percentages - computed: false, optional: true, required: false
  private _checkpointPercentages?: number[]; 
  public get checkpointPercentages() {
    return this.getNumberListAttribute('checkpoint_percentages');
  }
  public set checkpointPercentages(value: number[]) {
    this._checkpointPercentages = value;
  }
  public resetCheckpointPercentages() {
    this._checkpointPercentages = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get checkpointPercentagesInput() {
    return this._checkpointPercentages;
  }

  // instance_warmup - computed: false, optional: true, required: false
  private _instanceWarmup?: number; 
  public get instanceWarmup() {
    return this.getNumberAttribute('instance_warmup');
  }
  public set instanceWarmup(value: number) {
    this._instanceWarmup = value;
  }
  public resetInstanceWarmup() {
    this._instanceWarmup = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get instanceWarmupInput() {
    return this._instanceWarmup;
  }

  // max_healthy_percentage - computed: false, optional: true, required: false
  private _maxHealthyPercentage?: number; 
  public get maxHealthyPercentage() {
    return this.getNumberAttribute('max_healthy_percentage');
  }
  public set maxHealthyPercentage(value: number) {
    this._maxHealthyPercentage = value;
  }
  public resetMaxHealthyPercentage() {
    this._maxHealthyPercentage = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxHealthyPercentageInput() {
    return this._maxHealthyPercentage;
  }

  // min_healthy_percentage - computed: false, optional: true, required: false
  private _minHealthyPercentage?: number; 
  public get minHealthyPercentage() {
    return this.getNumberAttribute('min_healthy_percentage');
  }
  public set minHealthyPercentage(value: number) {
    this._minHealthyPercentage = value;
  }
  public resetMinHealthyPercentage() {
    this._minHealthyPercentage = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minHealthyPercentageInput() {
    return this._minHealthyPercentage;
  }

  // scale_in_protected_instances - computed: false, optional: true, required: false
  private _scaleInProtectedInstances?: string; 
  public get scaleInProtectedInstances() {
    return this.getStringAttribute('scale_in_protected_instances');
  }
  public set scaleInProtectedInstances(value: string) {
    this._scaleInProtectedInstances = value;
  }
  public resetScaleInProtectedInstances() {
    this._scaleInProtectedInstances = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get scaleInProtectedInstancesInput() {
    return this._scaleInProtectedInstances;
  }

  // skip_matching - computed: false, optional: true, required: false
  private _skipMatching?: boolean | cdktn.IResolvable; 
  public get skipMatching() {
    return this.getBooleanAttribute('skip_matching');
  }
  public set skipMatching(value: boolean | cdktn.IResolvable) {
    this._skipMatching = value;
  }
  public resetSkipMatching() {
    this._skipMatching = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get skipMatchingInput() {
    return this._skipMatching;
  }

  // standby_instances - computed: false, optional: true, required: false
  private _standbyInstances?: string; 
  public get standbyInstances() {
    return this.getStringAttribute('standby_instances');
  }
  public set standbyInstances(value: string) {
    this._standbyInstances = value;
  }
  public resetStandbyInstances() {
    this._standbyInstances = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get standbyInstancesInput() {
    return this._standbyInstances;
  }
}
export interface AutoscalingUpdatePolicyInstanceRefresh {
  /**
  * Refresh preferences, CloudFormation field names.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#preferences AutoscalingUpdatePolicy#preferences}
  */
  readonly preferences?: AutoscalingUpdatePolicyInstanceRefreshPreferences;
  /**
  * `Rolling` (default) or `ReplaceRootVolume`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#strategy AutoscalingUpdatePolicy#strategy}
  */
  readonly strategy?: string;
}

export function autoscalingUpdatePolicyInstanceRefreshToTerraform(struct?: AutoscalingUpdatePolicyInstanceRefresh | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    preferences: autoscalingUpdatePolicyInstanceRefreshPreferencesToTerraform(struct!.preferences),
    strategy: cdktn.stringToTerraform(struct!.strategy),
  }
}


export function autoscalingUpdatePolicyInstanceRefreshToHclTerraform(struct?: AutoscalingUpdatePolicyInstanceRefresh | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    preferences: {
      value: autoscalingUpdatePolicyInstanceRefreshPreferencesToHclTerraform(struct!.preferences),
      isBlock: true,
      type: "struct",
      storageClassType: "AutoscalingUpdatePolicyInstanceRefreshPreferences",
    },
    strategy: {
      value: cdktn.stringToHclTerraform(struct!.strategy),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class AutoscalingUpdatePolicyInstanceRefreshOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): AutoscalingUpdatePolicyInstanceRefresh | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._preferences?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.preferences = this._preferences?.internalValue;
    }
    if (this._strategy !== undefined) {
      hasAnyValues = true;
      internalValueResult.strategy = this._strategy;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AutoscalingUpdatePolicyInstanceRefresh | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._preferences.internalValue = undefined;
      this._strategy = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._preferences.internalValue = value.preferences;
      this._strategy = value.strategy;
    }
  }

  // preferences - computed: false, optional: true, required: false
  private _preferences = new AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference(this, "preferences");
  public get preferences() {
    return this._preferences;
  }
  public putPreferences(value: AutoscalingUpdatePolicyInstanceRefreshPreferences) {
    this._preferences.internalValue = value;
  }
  public resetPreferences() {
    this._preferences.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get preferencesInput() {
    return this._preferences.internalValue;
  }

  // strategy - computed: false, optional: true, required: false
  private _strategy?: string; 
  public get strategy() {
    return this.getStringAttribute('strategy');
  }
  public set strategy(value: string) {
    this._strategy = value;
  }
  public resetStrategy() {
    this._strategy = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get strategyInput() {
    return this._strategy;
  }
}
export interface AutoscalingUpdatePolicyLaunchTemplate {
  /**
  * Launch template id.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#launch_template_id AutoscalingUpdatePolicy#launch_template_id}
  */
  readonly launchTemplateId?: string;
  /**
  * Launch template name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#launch_template_name AutoscalingUpdatePolicy#launch_template_name}
  */
  readonly launchTemplateName?: string;
  /**
  * Version number. Unset means the latest version number, resolved at apply time. `$Latest` and `$Default` are refused because Auto Scaling does not allow rollback with them.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#version AutoscalingUpdatePolicy#version}
  */
  readonly version?: string;
}

export function autoscalingUpdatePolicyLaunchTemplateToTerraform(struct?: AutoscalingUpdatePolicyLaunchTemplate | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    launch_template_id: cdktn.stringToTerraform(struct!.launchTemplateId),
    launch_template_name: cdktn.stringToTerraform(struct!.launchTemplateName),
    version: cdktn.stringToTerraform(struct!.version),
  }
}


export function autoscalingUpdatePolicyLaunchTemplateToHclTerraform(struct?: AutoscalingUpdatePolicyLaunchTemplate | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    launch_template_id: {
      value: cdktn.stringToHclTerraform(struct!.launchTemplateId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    launch_template_name: {
      value: cdktn.stringToHclTerraform(struct!.launchTemplateName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    version: {
      value: cdktn.stringToHclTerraform(struct!.version),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class AutoscalingUpdatePolicyLaunchTemplateOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): AutoscalingUpdatePolicyLaunchTemplate | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._launchTemplateId !== undefined) {
      hasAnyValues = true;
      internalValueResult.launchTemplateId = this._launchTemplateId;
    }
    if (this._launchTemplateName !== undefined) {
      hasAnyValues = true;
      internalValueResult.launchTemplateName = this._launchTemplateName;
    }
    if (this._version !== undefined) {
      hasAnyValues = true;
      internalValueResult.version = this._version;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AutoscalingUpdatePolicyLaunchTemplate | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._launchTemplateId = undefined;
      this._launchTemplateName = undefined;
      this._version = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._launchTemplateId = value.launchTemplateId;
      this._launchTemplateName = value.launchTemplateName;
      this._version = value.version;
    }
  }

  // launch_template_id - computed: false, optional: true, required: false
  private _launchTemplateId?: string; 
  public get launchTemplateId() {
    return this.getStringAttribute('launch_template_id');
  }
  public set launchTemplateId(value: string) {
    this._launchTemplateId = value;
  }
  public resetLaunchTemplateId() {
    this._launchTemplateId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get launchTemplateIdInput() {
    return this._launchTemplateId;
  }

  // launch_template_name - computed: false, optional: true, required: false
  private _launchTemplateName?: string; 
  public get launchTemplateName() {
    return this.getStringAttribute('launch_template_name');
  }
  public set launchTemplateName(value: string) {
    this._launchTemplateName = value;
  }
  public resetLaunchTemplateName() {
    this._launchTemplateName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get launchTemplateNameInput() {
    return this._launchTemplateName;
  }

  // version - computed: false, optional: true, required: false
  private _version?: string; 
  public get version() {
    return this.getStringAttribute('version');
  }
  public set version(value: string) {
    this._version = value;
  }
  public resetVersion() {
    this._version = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get versionInput() {
    return this._version;
  }
}
export interface AutoscalingUpdatePolicyRollingUpdate {
  /**
  * `MaxBatchSize`: instances replaced at a time. Defaults to 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#max_batch_size AutoscalingUpdatePolicy#max_batch_size}
  */
  readonly maxBatchSize?: number;
  /**
  * `MinInstancesInService`: instances kept in service during the roll. Defaults to 0.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#min_instances_in_service AutoscalingUpdatePolicy#min_instances_in_service}
  */
  readonly minInstancesInService?: number;
  /**
  * `PauseTime`, ISO 8601 (`PT#H#M#S`, at most `PT1H`), sent as the refresh's instance warmup. Defaults to `PT0S`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#pause_time AutoscalingUpdatePolicy#pause_time}
  */
  readonly pauseTime?: string;
  /**
  * `SuspendProcesses`: suspended for the roll and always resumed after it. `Launch`, `Terminate` and `InstanceRefresh` are skipped because the refresh needs them, and processes already suspended on the group are left alone.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#suspend_processes AutoscalingUpdatePolicy#suspend_processes}
  */
  readonly suspendProcesses?: string[];
}

export function autoscalingUpdatePolicyRollingUpdateToTerraform(struct?: AutoscalingUpdatePolicyRollingUpdate | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    max_batch_size: cdktn.numberToTerraform(struct!.maxBatchSize),
    min_instances_in_service: cdktn.numberToTerraform(struct!.minInstancesInService),
    pause_time: cdktn.stringToTerraform(struct!.pauseTime),
    suspend_processes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.suspendProcesses),
  }
}


export function autoscalingUpdatePolicyRollingUpdateToHclTerraform(struct?: AutoscalingUpdatePolicyRollingUpdate | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    max_batch_size: {
      value: cdktn.numberToHclTerraform(struct!.maxBatchSize),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    min_instances_in_service: {
      value: cdktn.numberToHclTerraform(struct!.minInstancesInService),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    pause_time: {
      value: cdktn.stringToHclTerraform(struct!.pauseTime),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    suspend_processes: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.suspendProcesses),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class AutoscalingUpdatePolicyRollingUpdateOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): AutoscalingUpdatePolicyRollingUpdate | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._maxBatchSize !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxBatchSize = this._maxBatchSize;
    }
    if (this._minInstancesInService !== undefined) {
      hasAnyValues = true;
      internalValueResult.minInstancesInService = this._minInstancesInService;
    }
    if (this._pauseTime !== undefined) {
      hasAnyValues = true;
      internalValueResult.pauseTime = this._pauseTime;
    }
    if (this._suspendProcesses !== undefined) {
      hasAnyValues = true;
      internalValueResult.suspendProcesses = this._suspendProcesses;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: AutoscalingUpdatePolicyRollingUpdate | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._maxBatchSize = undefined;
      this._minInstancesInService = undefined;
      this._pauseTime = undefined;
      this._suspendProcesses = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._maxBatchSize = value.maxBatchSize;
      this._minInstancesInService = value.minInstancesInService;
      this._pauseTime = value.pauseTime;
      this._suspendProcesses = value.suspendProcesses;
    }
  }

  // max_batch_size - computed: false, optional: true, required: false
  private _maxBatchSize?: number; 
  public get maxBatchSize() {
    return this.getNumberAttribute('max_batch_size');
  }
  public set maxBatchSize(value: number) {
    this._maxBatchSize = value;
  }
  public resetMaxBatchSize() {
    this._maxBatchSize = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxBatchSizeInput() {
    return this._maxBatchSize;
  }

  // min_instances_in_service - computed: false, optional: true, required: false
  private _minInstancesInService?: number; 
  public get minInstancesInService() {
    return this.getNumberAttribute('min_instances_in_service');
  }
  public set minInstancesInService(value: number) {
    this._minInstancesInService = value;
  }
  public resetMinInstancesInService() {
    this._minInstancesInService = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get minInstancesInServiceInput() {
    return this._minInstancesInService;
  }

  // pause_time - computed: false, optional: true, required: false
  private _pauseTime?: string; 
  public get pauseTime() {
    return this.getStringAttribute('pause_time');
  }
  public set pauseTime(value: string) {
    this._pauseTime = value;
  }
  public resetPauseTime() {
    this._pauseTime = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get pauseTimeInput() {
    return this._pauseTime;
  }

  // suspend_processes - computed: false, optional: true, required: false
  private _suspendProcesses?: string[]; 
  public get suspendProcesses() {
    return this.getListAttribute('suspend_processes');
  }
  public set suspendProcesses(value: string[]) {
    this._suspendProcesses = value;
  }
  public resetSuspendProcesses() {
    this._suspendProcesses = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get suspendProcessesInput() {
    return this._suspendProcesses;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy cfncompat_autoscaling_update_policy}
*/
export class AutoscalingUpdatePolicy extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "cfncompat_autoscaling_update_policy";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a AutoscalingUpdatePolicy resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the AutoscalingUpdatePolicy to import
  * @param importFromId The id of the existing AutoscalingUpdatePolicy that should be imported. Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the AutoscalingUpdatePolicy to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "cfncompat_autoscaling_update_policy", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy cfncompat_autoscaling_update_policy} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options AutoscalingUpdatePolicyConfig
  */
  public constructor(scope: Construct, id: string, config: AutoscalingUpdatePolicyConfig) {
    super(scope, id, {
      terraformResourceType: 'cfncompat_autoscaling_update_policy',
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
    this._autoScalingGroupName = config.autoScalingGroupName;
    this._instanceRefresh.internalValue = config.instanceRefresh;
    this._launchTemplate.internalValue = config.launchTemplate;
    this._mixedInstancesPolicyJson = config.mixedInstancesPolicyJson;
    this._rollingUpdate.internalValue = config.rollingUpdate;
    this._timeout = config.timeout;
    this._triggers = config.triggers;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // auto_scaling_group_name - computed: false, optional: false, required: true
  private _autoScalingGroupName?: string; 
  public get autoScalingGroupName() {
    return this.getStringAttribute('auto_scaling_group_name');
  }
  public set autoScalingGroupName(value: string) {
    this._autoScalingGroupName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get autoScalingGroupNameInput() {
    return this._autoScalingGroupName;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // instance_refresh - computed: false, optional: true, required: false
  private _instanceRefresh = new AutoscalingUpdatePolicyInstanceRefreshOutputReference(this, "instance_refresh");
  public get instanceRefresh() {
    return this._instanceRefresh;
  }
  public putInstanceRefresh(value: AutoscalingUpdatePolicyInstanceRefresh) {
    this._instanceRefresh.internalValue = value;
  }
  public resetInstanceRefresh() {
    this._instanceRefresh.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get instanceRefreshInput() {
    return this._instanceRefresh.internalValue;
  }

  // last_instance_refresh_id - computed: true, optional: false, required: false
  public get lastInstanceRefreshId() {
    return this.getStringAttribute('last_instance_refresh_id');
  }

  // last_status - computed: true, optional: false, required: false
  public get lastStatus() {
    return this.getStringAttribute('last_status');
  }

  // last_status_reason - computed: true, optional: false, required: false
  public get lastStatusReason() {
    return this.getStringAttribute('last_status_reason');
  }

  // launch_template - computed: false, optional: true, required: false
  private _launchTemplate = new AutoscalingUpdatePolicyLaunchTemplateOutputReference(this, "launch_template");
  public get launchTemplate() {
    return this._launchTemplate;
  }
  public putLaunchTemplate(value: AutoscalingUpdatePolicyLaunchTemplate) {
    this._launchTemplate.internalValue = value;
  }
  public resetLaunchTemplate() {
    this._launchTemplate.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get launchTemplateInput() {
    return this._launchTemplate.internalValue;
  }

  // mixed_instances_policy_json - computed: false, optional: true, required: false
  private _mixedInstancesPolicyJson?: string; 
  public get mixedInstancesPolicyJson() {
    return this.getStringAttribute('mixed_instances_policy_json');
  }
  public set mixedInstancesPolicyJson(value: string) {
    this._mixedInstancesPolicyJson = value;
  }
  public resetMixedInstancesPolicyJson() {
    this._mixedInstancesPolicyJson = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get mixedInstancesPolicyJsonInput() {
    return this._mixedInstancesPolicyJson;
  }

  // rolling_update - computed: false, optional: true, required: false
  private _rollingUpdate = new AutoscalingUpdatePolicyRollingUpdateOutputReference(this, "rolling_update");
  public get rollingUpdate() {
    return this._rollingUpdate;
  }
  public putRollingUpdate(value: AutoscalingUpdatePolicyRollingUpdate) {
    this._rollingUpdate.internalValue = value;
  }
  public resetRollingUpdate() {
    this._rollingUpdate.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rollingUpdateInput() {
    return this._rollingUpdate.internalValue;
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

  // triggers - computed: false, optional: false, required: true
  private _triggers?: { [key: string]: string }; 
  public get triggers() {
    return this.getStringMapAttribute('triggers');
  }
  public set triggers(value: { [key: string]: string }) {
    this._triggers = value;
  }
  // Temporarily expose input value. Use with caution.
  public get triggersInput() {
    return this._triggers;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      auto_scaling_group_name: cdktn.stringToTerraform(this._autoScalingGroupName),
      instance_refresh: autoscalingUpdatePolicyInstanceRefreshToTerraform(this._instanceRefresh.internalValue),
      launch_template: autoscalingUpdatePolicyLaunchTemplateToTerraform(this._launchTemplate.internalValue),
      mixed_instances_policy_json: cdktn.stringToTerraform(this._mixedInstancesPolicyJson),
      rolling_update: autoscalingUpdatePolicyRollingUpdateToTerraform(this._rollingUpdate.internalValue),
      timeout: cdktn.numberToTerraform(this._timeout),
      triggers: cdktn.hashMapper(cdktn.stringToTerraform)(this._triggers),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      auto_scaling_group_name: {
        value: cdktn.stringToHclTerraform(this._autoScalingGroupName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      instance_refresh: {
        value: autoscalingUpdatePolicyInstanceRefreshToHclTerraform(this._instanceRefresh.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "AutoscalingUpdatePolicyInstanceRefresh",
      },
      launch_template: {
        value: autoscalingUpdatePolicyLaunchTemplateToHclTerraform(this._launchTemplate.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "AutoscalingUpdatePolicyLaunchTemplate",
      },
      mixed_instances_policy_json: {
        value: cdktn.stringToHclTerraform(this._mixedInstancesPolicyJson),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      rolling_update: {
        value: autoscalingUpdatePolicyRollingUpdateToHclTerraform(this._rollingUpdate.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "AutoscalingUpdatePolicyRollingUpdate",
      },
      timeout: {
        value: cdktn.numberToHclTerraform(this._timeout),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      triggers: {
        value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(this._triggers),
        isBlock: false,
        type: "map",
        storageClassType: "stringMap",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
