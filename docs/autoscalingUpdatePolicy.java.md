# `autoscalingUpdatePolicy` Submodule <a name="`autoscalingUpdatePolicy` Submodule" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AutoscalingUpdatePolicy <a name="AutoscalingUpdatePolicy" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy | cfncompat_autoscaling_update_policy}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.autoscaling_update_policy.AutoscalingUpdatePolicy;

AutoscalingUpdatePolicy.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .autoScalingGroupName(java.lang.String)
    .triggers(java.util.Map<java.lang.String, java.lang.String>)
//  .instanceRefresh(AutoscalingUpdatePolicyInstanceRefresh)
//  .launchTemplate(AutoscalingUpdatePolicyLaunchTemplate)
//  .mixedInstancesPolicyJson(java.lang.String)
//  .rollingUpdate(AutoscalingUpdatePolicyRollingUpdate)
//  .timeout(java.lang.Number)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.autoScalingGroupName">autoScalingGroupName</a></code> | <code>java.lang.String</code> | Name of the Auto Scaling group to roll. Changing it replaces this resource (no roll). |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.triggers">triggers</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | The CloudFormation roll-trigger properties of the group rendered as strings (for RollingUpdate: launch configuration, launch template, subnets, placement group; |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.instanceRefresh">instanceRefresh</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a></code> | CloudFormation `AutoScalingInstanceRefresh`, passed through with CloudFormation's defaults sent explicitly (they differ from the API's). |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.launchTemplate">launchTemplate</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a></code> | The launch template the group should run, passed as the refresh's desired configuration. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.mixedInstancesPolicyJson">mixedInstancesPolicyJson</a></code> | <code>java.lang.String</code> | The group's `MixedInstancesPolicy` in CloudFormation's shape, as JSON (`jsonencode`), passed as the refresh's desired configuration. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.rollingUpdate">rollingUpdate</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a></code> | CloudFormation `AutoScalingRollingUpdate`, translated at apply time into instance refresh preferences against the group's live desired capacity. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.timeout">timeout</a></code> | <code>java.lang.Number</code> | Seconds to wait for the refresh, 1-129600. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `autoScalingGroupName`<sup>Required</sup> <a name="autoScalingGroupName" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.autoScalingGroupName"></a>

- *Type:* java.lang.String

Name of the Auto Scaling group to roll. Changing it replaces this resource (no roll).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#auto_scaling_group_name | AutoscalingUpdatePolicy#auto_scaling_group_name}

---

##### `triggers`<sup>Required</sup> <a name="triggers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.triggers"></a>

- *Type:* java.util.Map<java.lang.String, java.lang.String>

The CloudFormation roll-trigger properties of the group rendered as strings (for RollingUpdate: launch configuration, launch template, subnets, placement group;

for InstanceRefresh also the mixed instances policy and availability zones). A change in any value rolls the group. With `rolling_update`, skip matching is used only when `launch_template` is the sole changed key: any other changed key replaces every instance, as CloudFormation does.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#triggers | AutoscalingUpdatePolicy#triggers}

---

##### `instanceRefresh`<sup>Optional</sup> <a name="instanceRefresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.instanceRefresh"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a>

CloudFormation `AutoScalingInstanceRefresh`, passed through with CloudFormation's defaults sent explicitly (they differ from the API's).

Exactly one of `rolling_update` and `instance_refresh`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#instance_refresh | AutoscalingUpdatePolicy#instance_refresh}

---

##### `launchTemplate`<sup>Optional</sup> <a name="launchTemplate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.launchTemplate"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a>

The launch template the group should run, passed as the refresh's desired configuration.

Exactly one of `launch_template_id` and `launch_template_name`. Conflicts with `mixed_instances_policy_json`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#launch_template | AutoscalingUpdatePolicy#launch_template}

---

##### `mixedInstancesPolicyJson`<sup>Optional</sup> <a name="mixedInstancesPolicyJson" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.mixedInstancesPolicyJson"></a>

- *Type:* java.lang.String

The group's `MixedInstancesPolicy` in CloudFormation's shape, as JSON (`jsonencode`), passed as the refresh's desired configuration.

Launch template versions in it follow the same rules as `launch_template.version`. Conflicts with `launch_template`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#mixed_instances_policy_json | AutoscalingUpdatePolicy#mixed_instances_policy_json}

---

##### `rollingUpdate`<sup>Optional</sup> <a name="rollingUpdate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.rollingUpdate"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a>

CloudFormation `AutoScalingRollingUpdate`, translated at apply time into instance refresh preferences against the group's live desired capacity.

Exactly one of `rolling_update` and `instance_refresh`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#rolling_update | AutoscalingUpdatePolicy#rolling_update}

---

##### `timeout`<sup>Optional</sup> <a name="timeout" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.timeout"></a>

- *Type:* java.lang.Number

Seconds to wait for the refresh, 1-129600.

Defaults to 129600 (36 hours, CloudFormation's bound). On expiry the refresh is rolled back (or cancelled) and the apply fails.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#timeout | AutoscalingUpdatePolicy#timeout}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putInstanceRefresh">putInstanceRefresh</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putLaunchTemplate">putLaunchTemplate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putRollingUpdate">putRollingUpdate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetInstanceRefresh">resetInstanceRefresh</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetLaunchTemplate">resetLaunchTemplate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetMixedInstancesPolicyJson">resetMixedInstancesPolicyJson</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetRollingUpdate">resetRollingUpdate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetTimeout">resetTimeout</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putInstanceRefresh` <a name="putInstanceRefresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putInstanceRefresh"></a>

```java
public void putInstanceRefresh(AutoscalingUpdatePolicyInstanceRefresh value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putInstanceRefresh.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a>

---

##### `putLaunchTemplate` <a name="putLaunchTemplate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putLaunchTemplate"></a>

```java
public void putLaunchTemplate(AutoscalingUpdatePolicyLaunchTemplate value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putLaunchTemplate.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a>

---

##### `putRollingUpdate` <a name="putRollingUpdate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putRollingUpdate"></a>

```java
public void putRollingUpdate(AutoscalingUpdatePolicyRollingUpdate value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putRollingUpdate.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a>

---

##### `resetInstanceRefresh` <a name="resetInstanceRefresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetInstanceRefresh"></a>

```java
public void resetInstanceRefresh()
```

##### `resetLaunchTemplate` <a name="resetLaunchTemplate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetLaunchTemplate"></a>

```java
public void resetLaunchTemplate()
```

##### `resetMixedInstancesPolicyJson` <a name="resetMixedInstancesPolicyJson" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetMixedInstancesPolicyJson"></a>

```java
public void resetMixedInstancesPolicyJson()
```

##### `resetRollingUpdate` <a name="resetRollingUpdate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetRollingUpdate"></a>

```java
public void resetRollingUpdate()
```

##### `resetTimeout` <a name="resetTimeout" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetTimeout"></a>

```java
public void resetTimeout()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a AutoscalingUpdatePolicy resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isConstruct"></a>

```java
import io.cdktn.providers.cfncompat.autoscaling_update_policy.AutoscalingUpdatePolicy;

AutoscalingUpdatePolicy.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformElement"></a>

```java
import io.cdktn.providers.cfncompat.autoscaling_update_policy.AutoscalingUpdatePolicy;

AutoscalingUpdatePolicy.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformResource"></a>

```java
import io.cdktn.providers.cfncompat.autoscaling_update_policy.AutoscalingUpdatePolicy;

AutoscalingUpdatePolicy.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport"></a>

```java
import io.cdktn.providers.cfncompat.autoscaling_update_policy.AutoscalingUpdatePolicy;

AutoscalingUpdatePolicy.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),AutoscalingUpdatePolicy.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a AutoscalingUpdatePolicy resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the AutoscalingUpdatePolicy to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing AutoscalingUpdatePolicy that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the AutoscalingUpdatePolicy to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.instanceRefresh">instanceRefresh</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference">AutoscalingUpdatePolicyInstanceRefreshOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastInstanceRefreshId">lastInstanceRefreshId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastStatus">lastStatus</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastStatusReason">lastStatusReason</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.launchTemplate">launchTemplate</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference">AutoscalingUpdatePolicyLaunchTemplateOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.rollingUpdate">rollingUpdate</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference">AutoscalingUpdatePolicyRollingUpdateOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.autoScalingGroupNameInput">autoScalingGroupNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.instanceRefreshInput">instanceRefreshInput</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a>\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.launchTemplateInput">launchTemplateInput</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a>\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.mixedInstancesPolicyJsonInput">mixedInstancesPolicyJsonInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.rollingUpdateInput">rollingUpdateInput</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a>\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.timeoutInput">timeoutInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.triggersInput">triggersInput</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.autoScalingGroupName">autoScalingGroupName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.mixedInstancesPolicyJson">mixedInstancesPolicyJson</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.timeout">timeout</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.triggers">triggers</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `instanceRefresh`<sup>Required</sup> <a name="instanceRefresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.instanceRefresh"></a>

```java
public AutoscalingUpdatePolicyInstanceRefreshOutputReference getInstanceRefresh();
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference">AutoscalingUpdatePolicyInstanceRefreshOutputReference</a>

---

##### `lastInstanceRefreshId`<sup>Required</sup> <a name="lastInstanceRefreshId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastInstanceRefreshId"></a>

```java
public java.lang.String getLastInstanceRefreshId();
```

- *Type:* java.lang.String

---

##### `lastStatus`<sup>Required</sup> <a name="lastStatus" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastStatus"></a>

```java
public java.lang.String getLastStatus();
```

- *Type:* java.lang.String

---

##### `lastStatusReason`<sup>Required</sup> <a name="lastStatusReason" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastStatusReason"></a>

```java
public java.lang.String getLastStatusReason();
```

- *Type:* java.lang.String

---

##### `launchTemplate`<sup>Required</sup> <a name="launchTemplate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.launchTemplate"></a>

```java
public AutoscalingUpdatePolicyLaunchTemplateOutputReference getLaunchTemplate();
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference">AutoscalingUpdatePolicyLaunchTemplateOutputReference</a>

---

##### `rollingUpdate`<sup>Required</sup> <a name="rollingUpdate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.rollingUpdate"></a>

```java
public AutoscalingUpdatePolicyRollingUpdateOutputReference getRollingUpdate();
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference">AutoscalingUpdatePolicyRollingUpdateOutputReference</a>

---

##### `autoScalingGroupNameInput`<sup>Optional</sup> <a name="autoScalingGroupNameInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.autoScalingGroupNameInput"></a>

```java
public java.lang.String getAutoScalingGroupNameInput();
```

- *Type:* java.lang.String

---

##### `instanceRefreshInput`<sup>Optional</sup> <a name="instanceRefreshInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.instanceRefreshInput"></a>

```java
public AutoscalingUpdatePolicyInstanceRefresh|IResolvable getInstanceRefreshInput();
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a>|io.cdktn.cdktn.IResolvable

---

##### `launchTemplateInput`<sup>Optional</sup> <a name="launchTemplateInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.launchTemplateInput"></a>

```java
public AutoscalingUpdatePolicyLaunchTemplate|IResolvable getLaunchTemplateInput();
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a>|io.cdktn.cdktn.IResolvable

---

##### `mixedInstancesPolicyJsonInput`<sup>Optional</sup> <a name="mixedInstancesPolicyJsonInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.mixedInstancesPolicyJsonInput"></a>

```java
public java.lang.String getMixedInstancesPolicyJsonInput();
```

- *Type:* java.lang.String

---

##### `rollingUpdateInput`<sup>Optional</sup> <a name="rollingUpdateInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.rollingUpdateInput"></a>

```java
public AutoscalingUpdatePolicyRollingUpdate|IResolvable getRollingUpdateInput();
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a>|io.cdktn.cdktn.IResolvable

---

##### `timeoutInput`<sup>Optional</sup> <a name="timeoutInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.timeoutInput"></a>

```java
public java.lang.Number getTimeoutInput();
```

- *Type:* java.lang.Number

---

##### `triggersInput`<sup>Optional</sup> <a name="triggersInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.triggersInput"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTriggersInput();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

---

##### `autoScalingGroupName`<sup>Required</sup> <a name="autoScalingGroupName" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.autoScalingGroupName"></a>

```java
public java.lang.String getAutoScalingGroupName();
```

- *Type:* java.lang.String

---

##### `mixedInstancesPolicyJson`<sup>Required</sup> <a name="mixedInstancesPolicyJson" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.mixedInstancesPolicyJson"></a>

```java
public java.lang.String getMixedInstancesPolicyJson();
```

- *Type:* java.lang.String

---

##### `timeout`<sup>Required</sup> <a name="timeout" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.timeout"></a>

```java
public java.lang.Number getTimeout();
```

- *Type:* java.lang.Number

---

##### `triggers`<sup>Required</sup> <a name="triggers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.triggers"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTriggers();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### AutoscalingUpdatePolicyConfig <a name="AutoscalingUpdatePolicyConfig" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.autoscaling_update_policy.AutoscalingUpdatePolicyConfig;

AutoscalingUpdatePolicyConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .autoScalingGroupName(java.lang.String)
    .triggers(java.util.Map<java.lang.String, java.lang.String>)
//  .instanceRefresh(AutoscalingUpdatePolicyInstanceRefresh)
//  .launchTemplate(AutoscalingUpdatePolicyLaunchTemplate)
//  .mixedInstancesPolicyJson(java.lang.String)
//  .rollingUpdate(AutoscalingUpdatePolicyRollingUpdate)
//  .timeout(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.autoScalingGroupName">autoScalingGroupName</a></code> | <code>java.lang.String</code> | Name of the Auto Scaling group to roll. Changing it replaces this resource (no roll). |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.triggers">triggers</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | The CloudFormation roll-trigger properties of the group rendered as strings (for RollingUpdate: launch configuration, launch template, subnets, placement group; |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.instanceRefresh">instanceRefresh</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a></code> | CloudFormation `AutoScalingInstanceRefresh`, passed through with CloudFormation's defaults sent explicitly (they differ from the API's). |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.launchTemplate">launchTemplate</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a></code> | The launch template the group should run, passed as the refresh's desired configuration. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.mixedInstancesPolicyJson">mixedInstancesPolicyJson</a></code> | <code>java.lang.String</code> | The group's `MixedInstancesPolicy` in CloudFormation's shape, as JSON (`jsonencode`), passed as the refresh's desired configuration. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.rollingUpdate">rollingUpdate</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a></code> | CloudFormation `AutoScalingRollingUpdate`, translated at apply time into instance refresh preferences against the group's live desired capacity. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.timeout">timeout</a></code> | <code>java.lang.Number</code> | Seconds to wait for the refresh, 1-129600. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `autoScalingGroupName`<sup>Required</sup> <a name="autoScalingGroupName" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.autoScalingGroupName"></a>

```java
public java.lang.String getAutoScalingGroupName();
```

- *Type:* java.lang.String

Name of the Auto Scaling group to roll. Changing it replaces this resource (no roll).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#auto_scaling_group_name | AutoscalingUpdatePolicy#auto_scaling_group_name}

---

##### `triggers`<sup>Required</sup> <a name="triggers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.triggers"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTriggers();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

The CloudFormation roll-trigger properties of the group rendered as strings (for RollingUpdate: launch configuration, launch template, subnets, placement group;

for InstanceRefresh also the mixed instances policy and availability zones). A change in any value rolls the group. With `rolling_update`, skip matching is used only when `launch_template` is the sole changed key: any other changed key replaces every instance, as CloudFormation does.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#triggers | AutoscalingUpdatePolicy#triggers}

---

##### `instanceRefresh`<sup>Optional</sup> <a name="instanceRefresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.instanceRefresh"></a>

```java
public AutoscalingUpdatePolicyInstanceRefresh getInstanceRefresh();
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a>

CloudFormation `AutoScalingInstanceRefresh`, passed through with CloudFormation's defaults sent explicitly (they differ from the API's).

Exactly one of `rolling_update` and `instance_refresh`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#instance_refresh | AutoscalingUpdatePolicy#instance_refresh}

---

##### `launchTemplate`<sup>Optional</sup> <a name="launchTemplate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.launchTemplate"></a>

```java
public AutoscalingUpdatePolicyLaunchTemplate getLaunchTemplate();
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a>

The launch template the group should run, passed as the refresh's desired configuration.

Exactly one of `launch_template_id` and `launch_template_name`. Conflicts with `mixed_instances_policy_json`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#launch_template | AutoscalingUpdatePolicy#launch_template}

---

##### `mixedInstancesPolicyJson`<sup>Optional</sup> <a name="mixedInstancesPolicyJson" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.mixedInstancesPolicyJson"></a>

```java
public java.lang.String getMixedInstancesPolicyJson();
```

- *Type:* java.lang.String

The group's `MixedInstancesPolicy` in CloudFormation's shape, as JSON (`jsonencode`), passed as the refresh's desired configuration.

Launch template versions in it follow the same rules as `launch_template.version`. Conflicts with `launch_template`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#mixed_instances_policy_json | AutoscalingUpdatePolicy#mixed_instances_policy_json}

---

##### `rollingUpdate`<sup>Optional</sup> <a name="rollingUpdate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.rollingUpdate"></a>

```java
public AutoscalingUpdatePolicyRollingUpdate getRollingUpdate();
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a>

CloudFormation `AutoScalingRollingUpdate`, translated at apply time into instance refresh preferences against the group's live desired capacity.

Exactly one of `rolling_update` and `instance_refresh`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#rolling_update | AutoscalingUpdatePolicy#rolling_update}

---

##### `timeout`<sup>Optional</sup> <a name="timeout" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.timeout"></a>

```java
public java.lang.Number getTimeout();
```

- *Type:* java.lang.Number

Seconds to wait for the refresh, 1-129600.

Defaults to 129600 (36 hours, CloudFormation's bound). On expiry the refresh is rolled back (or cancelled) and the apply fails.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#timeout | AutoscalingUpdatePolicy#timeout}

---

### AutoscalingUpdatePolicyInstanceRefresh <a name="AutoscalingUpdatePolicyInstanceRefresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.autoscaling_update_policy.AutoscalingUpdatePolicyInstanceRefresh;

AutoscalingUpdatePolicyInstanceRefresh.builder()
//  .preferences(AutoscalingUpdatePolicyInstanceRefreshPreferences)
//  .strategy(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh.property.preferences">preferences</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a></code> | Refresh preferences, CloudFormation field names. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh.property.strategy">strategy</a></code> | <code>java.lang.String</code> | `Rolling` (default) or `ReplaceRootVolume`. |

---

##### `preferences`<sup>Optional</sup> <a name="preferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh.property.preferences"></a>

```java
public AutoscalingUpdatePolicyInstanceRefreshPreferences getPreferences();
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a>

Refresh preferences, CloudFormation field names.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#preferences | AutoscalingUpdatePolicy#preferences}

---

##### `strategy`<sup>Optional</sup> <a name="strategy" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh.property.strategy"></a>

```java
public java.lang.String getStrategy();
```

- *Type:* java.lang.String

`Rolling` (default) or `ReplaceRootVolume`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#strategy | AutoscalingUpdatePolicy#strategy}

---

### AutoscalingUpdatePolicyInstanceRefreshPreferences <a name="AutoscalingUpdatePolicyInstanceRefreshPreferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.autoscaling_update_policy.AutoscalingUpdatePolicyInstanceRefreshPreferences;

AutoscalingUpdatePolicyInstanceRefreshPreferences.builder()
//  .alarmSpecification(AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification)
//  .bakeTime(java.lang.Number)
//  .checkpointDelay(java.lang.Number)
//  .checkpointPercentages(java.util.List<java.lang.Number>)
//  .instanceWarmup(java.lang.Number)
//  .maxHealthyPercentage(java.lang.Number)
//  .minHealthyPercentage(java.lang.Number)
//  .scaleInProtectedInstances(java.lang.String)
//  .skipMatching(java.lang.Boolean|IResolvable)
//  .standbyInstances(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.alarmSpecification">alarmSpecification</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a></code> | CloudWatch alarms that fail the refresh (and so roll it back) when they go into ALARM. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.bakeTime">bakeTime</a></code> | <code>java.lang.Number</code> | Seconds. Defaults to 0. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.checkpointDelay">checkpointDelay</a></code> | <code>java.lang.Number</code> | Seconds; requires `checkpoint_percentages`. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.checkpointPercentages">checkpointPercentages</a></code> | <code>java.util.List<java.lang.Number></code> | Strictly ascending, 1-100. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.instanceWarmup">instanceWarmup</a></code> | <code>java.lang.Number</code> | Seconds. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.maxHealthyPercentage">maxHealthyPercentage</a></code> | <code>java.lang.Number</code> | 100-200, at most 100 above `min_healthy_percentage`, which it requires. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.minHealthyPercentage">minHealthyPercentage</a></code> | <code>java.lang.Number</code> | 0-100. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.scaleInProtectedInstances">scaleInProtectedInstances</a></code> | <code>java.lang.String</code> | `Refresh`, `Ignore` or `Wait`. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.skipMatching">skipMatching</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Defaults to `true` (CloudFormation's default; the API's is `false`). |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.standbyInstances">standbyInstances</a></code> | <code>java.lang.String</code> | `Terminate`, `Ignore` or `Wait`. |

---

##### `alarmSpecification`<sup>Optional</sup> <a name="alarmSpecification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.alarmSpecification"></a>

```java
public AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification getAlarmSpecification();
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a>

CloudWatch alarms that fail the refresh (and so roll it back) when they go into ALARM.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#alarm_specification | AutoscalingUpdatePolicy#alarm_specification}

---

##### `bakeTime`<sup>Optional</sup> <a name="bakeTime" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.bakeTime"></a>

```java
public java.lang.Number getBakeTime();
```

- *Type:* java.lang.Number

Seconds. Defaults to 0.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#bake_time | AutoscalingUpdatePolicy#bake_time}

---

##### `checkpointDelay`<sup>Optional</sup> <a name="checkpointDelay" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.checkpointDelay"></a>

```java
public java.lang.Number getCheckpointDelay();
```

- *Type:* java.lang.Number

Seconds; requires `checkpoint_percentages`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#checkpoint_delay | AutoscalingUpdatePolicy#checkpoint_delay}

---

##### `checkpointPercentages`<sup>Optional</sup> <a name="checkpointPercentages" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.checkpointPercentages"></a>

```java
public java.util.List<java.lang.Number> getCheckpointPercentages();
```

- *Type:* java.util.List<java.lang.Number>

Strictly ascending, 1-100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#checkpoint_percentages | AutoscalingUpdatePolicy#checkpoint_percentages}

---

##### `instanceWarmup`<sup>Optional</sup> <a name="instanceWarmup" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.instanceWarmup"></a>

```java
public java.lang.Number getInstanceWarmup();
```

- *Type:* java.lang.Number

Seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#instance_warmup | AutoscalingUpdatePolicy#instance_warmup}

---

##### `maxHealthyPercentage`<sup>Optional</sup> <a name="maxHealthyPercentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.maxHealthyPercentage"></a>

```java
public java.lang.Number getMaxHealthyPercentage();
```

- *Type:* java.lang.Number

100-200, at most 100 above `min_healthy_percentage`, which it requires.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#max_healthy_percentage | AutoscalingUpdatePolicy#max_healthy_percentage}

---

##### `minHealthyPercentage`<sup>Optional</sup> <a name="minHealthyPercentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.minHealthyPercentage"></a>

```java
public java.lang.Number getMinHealthyPercentage();
```

- *Type:* java.lang.Number

0-100.

When neither healthy percentage is set, both come from the group's instance maintenance policy, else 100/110 (`Rolling`) or 90/100 (`ReplaceRootVolume`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#min_healthy_percentage | AutoscalingUpdatePolicy#min_healthy_percentage}

---

##### `scaleInProtectedInstances`<sup>Optional</sup> <a name="scaleInProtectedInstances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.scaleInProtectedInstances"></a>

```java
public java.lang.String getScaleInProtectedInstances();
```

- *Type:* java.lang.String

`Refresh`, `Ignore` or `Wait`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#scale_in_protected_instances | AutoscalingUpdatePolicy#scale_in_protected_instances}

---

##### `skipMatching`<sup>Optional</sup> <a name="skipMatching" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.skipMatching"></a>

```java
public java.lang.Boolean|IResolvable getSkipMatching();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Defaults to `true` (CloudFormation's default; the API's is `false`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#skip_matching | AutoscalingUpdatePolicy#skip_matching}

---

##### `standbyInstances`<sup>Optional</sup> <a name="standbyInstances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.standbyInstances"></a>

```java
public java.lang.String getStandbyInstances();
```

- *Type:* java.lang.String

`Terminate`, `Ignore` or `Wait`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#standby_instances | AutoscalingUpdatePolicy#standby_instances}

---

### AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification <a name="AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.autoscaling_update_policy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification;

AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification.builder()
//  .alarms(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification.property.alarms">alarms</a></code> | <code>java.util.List<java.lang.String></code> | Alarm names, at most 10. |

---

##### `alarms`<sup>Optional</sup> <a name="alarms" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification.property.alarms"></a>

```java
public java.util.List<java.lang.String> getAlarms();
```

- *Type:* java.util.List<java.lang.String>

Alarm names, at most 10.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#alarms | AutoscalingUpdatePolicy#alarms}

---

### AutoscalingUpdatePolicyLaunchTemplate <a name="AutoscalingUpdatePolicyLaunchTemplate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.autoscaling_update_policy.AutoscalingUpdatePolicyLaunchTemplate;

AutoscalingUpdatePolicyLaunchTemplate.builder()
//  .launchTemplateId(java.lang.String)
//  .launchTemplateName(java.lang.String)
//  .version(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.launchTemplateId">launchTemplateId</a></code> | <code>java.lang.String</code> | Launch template id. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.launchTemplateName">launchTemplateName</a></code> | <code>java.lang.String</code> | Launch template name. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.version">version</a></code> | <code>java.lang.String</code> | Version number. |

---

##### `launchTemplateId`<sup>Optional</sup> <a name="launchTemplateId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.launchTemplateId"></a>

```java
public java.lang.String getLaunchTemplateId();
```

- *Type:* java.lang.String

Launch template id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#launch_template_id | AutoscalingUpdatePolicy#launch_template_id}

---

##### `launchTemplateName`<sup>Optional</sup> <a name="launchTemplateName" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.launchTemplateName"></a>

```java
public java.lang.String getLaunchTemplateName();
```

- *Type:* java.lang.String

Launch template name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#launch_template_name | AutoscalingUpdatePolicy#launch_template_name}

---

##### `version`<sup>Optional</sup> <a name="version" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.version"></a>

```java
public java.lang.String getVersion();
```

- *Type:* java.lang.String

Version number.

Unset means the latest version number, resolved at apply time. `$Latest` and `$Default` are refused because Auto Scaling does not allow rollback with them.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#version | AutoscalingUpdatePolicy#version}

---

### AutoscalingUpdatePolicyRollingUpdate <a name="AutoscalingUpdatePolicyRollingUpdate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.autoscaling_update_policy.AutoscalingUpdatePolicyRollingUpdate;

AutoscalingUpdatePolicyRollingUpdate.builder()
//  .maxBatchSize(java.lang.Number)
//  .minInstancesInService(java.lang.Number)
//  .pauseTime(java.lang.String)
//  .suspendProcesses(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.maxBatchSize">maxBatchSize</a></code> | <code>java.lang.Number</code> | `MaxBatchSize`: instances replaced at a time. Defaults to 1. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.minInstancesInService">minInstancesInService</a></code> | <code>java.lang.Number</code> | `MinInstancesInService`: instances kept in service during the roll. Defaults to 0. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.pauseTime">pauseTime</a></code> | <code>java.lang.String</code> | `PauseTime`, ISO 8601 (`PT#H#M#S`, at most `PT1H`), sent as the refresh's instance warmup. Defaults to `PT0S`. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.suspendProcesses">suspendProcesses</a></code> | <code>java.util.List<java.lang.String></code> | `SuspendProcesses`: suspended for the roll and always resumed after it. |

---

##### `maxBatchSize`<sup>Optional</sup> <a name="maxBatchSize" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.maxBatchSize"></a>

```java
public java.lang.Number getMaxBatchSize();
```

- *Type:* java.lang.Number

`MaxBatchSize`: instances replaced at a time. Defaults to 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#max_batch_size | AutoscalingUpdatePolicy#max_batch_size}

---

##### `minInstancesInService`<sup>Optional</sup> <a name="minInstancesInService" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.minInstancesInService"></a>

```java
public java.lang.Number getMinInstancesInService();
```

- *Type:* java.lang.Number

`MinInstancesInService`: instances kept in service during the roll. Defaults to 0.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#min_instances_in_service | AutoscalingUpdatePolicy#min_instances_in_service}

---

##### `pauseTime`<sup>Optional</sup> <a name="pauseTime" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.pauseTime"></a>

```java
public java.lang.String getPauseTime();
```

- *Type:* java.lang.String

`PauseTime`, ISO 8601 (`PT#H#M#S`, at most `PT1H`), sent as the refresh's instance warmup. Defaults to `PT0S`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#pause_time | AutoscalingUpdatePolicy#pause_time}

---

##### `suspendProcesses`<sup>Optional</sup> <a name="suspendProcesses" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.suspendProcesses"></a>

```java
public java.util.List<java.lang.String> getSuspendProcesses();
```

- *Type:* java.util.List<java.lang.String>

`SuspendProcesses`: suspended for the roll and always resumed after it.

`Launch`, `Terminate` and `InstanceRefresh` are skipped because the refresh needs them, and processes already suspended on the group are left alone.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#suspend_processes | AutoscalingUpdatePolicy#suspend_processes}

---

## Classes <a name="Classes" id="Classes"></a>

### AutoscalingUpdatePolicyInstanceRefreshOutputReference <a name="AutoscalingUpdatePolicyInstanceRefreshOutputReference" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.autoscaling_update_policy.AutoscalingUpdatePolicyInstanceRefreshOutputReference;

new AutoscalingUpdatePolicyInstanceRefreshOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences">putPreferences</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resetPreferences">resetPreferences</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resetStrategy">resetStrategy</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putPreferences` <a name="putPreferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences"></a>

```java
public void putPreferences(AutoscalingUpdatePolicyInstanceRefreshPreferences value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a>

---

##### `resetPreferences` <a name="resetPreferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resetPreferences"></a>

```java
public void resetPreferences()
```

##### `resetStrategy` <a name="resetStrategy" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resetStrategy"></a>

```java
public void resetStrategy()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.preferences">preferences</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference">AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.preferencesInput">preferencesInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.strategyInput">strategyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.strategy">strategy</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a>\|io.cdktn.cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `preferences`<sup>Required</sup> <a name="preferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.preferences"></a>

```java
public AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference getPreferences();
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference">AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference</a>

---

##### `preferencesInput`<sup>Optional</sup> <a name="preferencesInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.preferencesInput"></a>

```java
public IResolvable|AutoscalingUpdatePolicyInstanceRefreshPreferences getPreferencesInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a>

---

##### `strategyInput`<sup>Optional</sup> <a name="strategyInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.strategyInput"></a>

```java
public java.lang.String getStrategyInput();
```

- *Type:* java.lang.String

---

##### `strategy`<sup>Required</sup> <a name="strategy" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.strategy"></a>

```java
public java.lang.String getStrategy();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.internalValue"></a>

```java
public AutoscalingUpdatePolicyInstanceRefresh|IResolvable getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a>|io.cdktn.cdktn.IResolvable

---


### AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference <a name="AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.autoscaling_update_policy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference;

new AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.resetAlarms">resetAlarms</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAlarms` <a name="resetAlarms" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.resetAlarms"></a>

```java
public void resetAlarms()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.alarmsInput">alarmsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.alarms">alarms</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a>\|io.cdktn.cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `alarmsInput`<sup>Optional</sup> <a name="alarmsInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.alarmsInput"></a>

```java
public java.util.List<java.lang.String> getAlarmsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `alarms`<sup>Required</sup> <a name="alarms" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.alarms"></a>

```java
public java.util.List<java.lang.String> getAlarms();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.internalValue"></a>

```java
public AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification|IResolvable getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a>|io.cdktn.cdktn.IResolvable

---


### AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference <a name="AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.autoscaling_update_policy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference;

new AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.putAlarmSpecification">putAlarmSpecification</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetAlarmSpecification">resetAlarmSpecification</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetBakeTime">resetBakeTime</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetCheckpointDelay">resetCheckpointDelay</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetCheckpointPercentages">resetCheckpointPercentages</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetInstanceWarmup">resetInstanceWarmup</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetMaxHealthyPercentage">resetMaxHealthyPercentage</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetMinHealthyPercentage">resetMinHealthyPercentage</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetScaleInProtectedInstances">resetScaleInProtectedInstances</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetSkipMatching">resetSkipMatching</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetStandbyInstances">resetStandbyInstances</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAlarmSpecification` <a name="putAlarmSpecification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.putAlarmSpecification"></a>

```java
public void putAlarmSpecification(AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.putAlarmSpecification.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a>

---

##### `resetAlarmSpecification` <a name="resetAlarmSpecification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetAlarmSpecification"></a>

```java
public void resetAlarmSpecification()
```

##### `resetBakeTime` <a name="resetBakeTime" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetBakeTime"></a>

```java
public void resetBakeTime()
```

##### `resetCheckpointDelay` <a name="resetCheckpointDelay" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetCheckpointDelay"></a>

```java
public void resetCheckpointDelay()
```

##### `resetCheckpointPercentages` <a name="resetCheckpointPercentages" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetCheckpointPercentages"></a>

```java
public void resetCheckpointPercentages()
```

##### `resetInstanceWarmup` <a name="resetInstanceWarmup" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetInstanceWarmup"></a>

```java
public void resetInstanceWarmup()
```

##### `resetMaxHealthyPercentage` <a name="resetMaxHealthyPercentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetMaxHealthyPercentage"></a>

```java
public void resetMaxHealthyPercentage()
```

##### `resetMinHealthyPercentage` <a name="resetMinHealthyPercentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetMinHealthyPercentage"></a>

```java
public void resetMinHealthyPercentage()
```

##### `resetScaleInProtectedInstances` <a name="resetScaleInProtectedInstances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetScaleInProtectedInstances"></a>

```java
public void resetScaleInProtectedInstances()
```

##### `resetSkipMatching` <a name="resetSkipMatching" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetSkipMatching"></a>

```java
public void resetSkipMatching()
```

##### `resetStandbyInstances` <a name="resetStandbyInstances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetStandbyInstances"></a>

```java
public void resetStandbyInstances()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.alarmSpecification">alarmSpecification</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.alarmSpecificationInput">alarmSpecificationInput</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a>\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.bakeTimeInput">bakeTimeInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointDelayInput">checkpointDelayInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointPercentagesInput">checkpointPercentagesInput</a></code> | <code>java.util.List<java.lang.Number></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.instanceWarmupInput">instanceWarmupInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.maxHealthyPercentageInput">maxHealthyPercentageInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.minHealthyPercentageInput">minHealthyPercentageInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.scaleInProtectedInstancesInput">scaleInProtectedInstancesInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.skipMatchingInput">skipMatchingInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.standbyInstancesInput">standbyInstancesInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.bakeTime">bakeTime</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointDelay">checkpointDelay</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointPercentages">checkpointPercentages</a></code> | <code>java.util.List<java.lang.Number></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.instanceWarmup">instanceWarmup</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.maxHealthyPercentage">maxHealthyPercentage</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.minHealthyPercentage">minHealthyPercentage</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.scaleInProtectedInstances">scaleInProtectedInstances</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.skipMatching">skipMatching</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.standbyInstances">standbyInstances</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `alarmSpecification`<sup>Required</sup> <a name="alarmSpecification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.alarmSpecification"></a>

```java
public AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference getAlarmSpecification();
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference</a>

---

##### `alarmSpecificationInput`<sup>Optional</sup> <a name="alarmSpecificationInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.alarmSpecificationInput"></a>

```java
public AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification|IResolvable getAlarmSpecificationInput();
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a>|io.cdktn.cdktn.IResolvable

---

##### `bakeTimeInput`<sup>Optional</sup> <a name="bakeTimeInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.bakeTimeInput"></a>

```java
public java.lang.Number getBakeTimeInput();
```

- *Type:* java.lang.Number

---

##### `checkpointDelayInput`<sup>Optional</sup> <a name="checkpointDelayInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointDelayInput"></a>

```java
public java.lang.Number getCheckpointDelayInput();
```

- *Type:* java.lang.Number

---

##### `checkpointPercentagesInput`<sup>Optional</sup> <a name="checkpointPercentagesInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointPercentagesInput"></a>

```java
public java.util.List<java.lang.Number> getCheckpointPercentagesInput();
```

- *Type:* java.util.List<java.lang.Number>

---

##### `instanceWarmupInput`<sup>Optional</sup> <a name="instanceWarmupInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.instanceWarmupInput"></a>

```java
public java.lang.Number getInstanceWarmupInput();
```

- *Type:* java.lang.Number

---

##### `maxHealthyPercentageInput`<sup>Optional</sup> <a name="maxHealthyPercentageInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.maxHealthyPercentageInput"></a>

```java
public java.lang.Number getMaxHealthyPercentageInput();
```

- *Type:* java.lang.Number

---

##### `minHealthyPercentageInput`<sup>Optional</sup> <a name="minHealthyPercentageInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.minHealthyPercentageInput"></a>

```java
public java.lang.Number getMinHealthyPercentageInput();
```

- *Type:* java.lang.Number

---

##### `scaleInProtectedInstancesInput`<sup>Optional</sup> <a name="scaleInProtectedInstancesInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.scaleInProtectedInstancesInput"></a>

```java
public java.lang.String getScaleInProtectedInstancesInput();
```

- *Type:* java.lang.String

---

##### `skipMatchingInput`<sup>Optional</sup> <a name="skipMatchingInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.skipMatchingInput"></a>

```java
public java.lang.Boolean|IResolvable getSkipMatchingInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `standbyInstancesInput`<sup>Optional</sup> <a name="standbyInstancesInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.standbyInstancesInput"></a>

```java
public java.lang.String getStandbyInstancesInput();
```

- *Type:* java.lang.String

---

##### `bakeTime`<sup>Required</sup> <a name="bakeTime" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.bakeTime"></a>

```java
public java.lang.Number getBakeTime();
```

- *Type:* java.lang.Number

---

##### `checkpointDelay`<sup>Required</sup> <a name="checkpointDelay" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointDelay"></a>

```java
public java.lang.Number getCheckpointDelay();
```

- *Type:* java.lang.Number

---

##### `checkpointPercentages`<sup>Required</sup> <a name="checkpointPercentages" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointPercentages"></a>

```java
public java.util.List<java.lang.Number> getCheckpointPercentages();
```

- *Type:* java.util.List<java.lang.Number>

---

##### `instanceWarmup`<sup>Required</sup> <a name="instanceWarmup" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.instanceWarmup"></a>

```java
public java.lang.Number getInstanceWarmup();
```

- *Type:* java.lang.Number

---

##### `maxHealthyPercentage`<sup>Required</sup> <a name="maxHealthyPercentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.maxHealthyPercentage"></a>

```java
public java.lang.Number getMaxHealthyPercentage();
```

- *Type:* java.lang.Number

---

##### `minHealthyPercentage`<sup>Required</sup> <a name="minHealthyPercentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.minHealthyPercentage"></a>

```java
public java.lang.Number getMinHealthyPercentage();
```

- *Type:* java.lang.Number

---

##### `scaleInProtectedInstances`<sup>Required</sup> <a name="scaleInProtectedInstances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.scaleInProtectedInstances"></a>

```java
public java.lang.String getScaleInProtectedInstances();
```

- *Type:* java.lang.String

---

##### `skipMatching`<sup>Required</sup> <a name="skipMatching" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.skipMatching"></a>

```java
public java.lang.Boolean|IResolvable getSkipMatching();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `standbyInstances`<sup>Required</sup> <a name="standbyInstances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.standbyInstances"></a>

```java
public java.lang.String getStandbyInstances();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.internalValue"></a>

```java
public IResolvable|AutoscalingUpdatePolicyInstanceRefreshPreferences getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a>

---


### AutoscalingUpdatePolicyLaunchTemplateOutputReference <a name="AutoscalingUpdatePolicyLaunchTemplateOutputReference" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.autoscaling_update_policy.AutoscalingUpdatePolicyLaunchTemplateOutputReference;

new AutoscalingUpdatePolicyLaunchTemplateOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetLaunchTemplateId">resetLaunchTemplateId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetLaunchTemplateName">resetLaunchTemplateName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetVersion">resetVersion</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetLaunchTemplateId` <a name="resetLaunchTemplateId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetLaunchTemplateId"></a>

```java
public void resetLaunchTemplateId()
```

##### `resetLaunchTemplateName` <a name="resetLaunchTemplateName" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetLaunchTemplateName"></a>

```java
public void resetLaunchTemplateName()
```

##### `resetVersion` <a name="resetVersion" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetVersion"></a>

```java
public void resetVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateIdInput">launchTemplateIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateNameInput">launchTemplateNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.versionInput">versionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateId">launchTemplateId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateName">launchTemplateName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.version">version</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a>\|io.cdktn.cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `launchTemplateIdInput`<sup>Optional</sup> <a name="launchTemplateIdInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateIdInput"></a>

```java
public java.lang.String getLaunchTemplateIdInput();
```

- *Type:* java.lang.String

---

##### `launchTemplateNameInput`<sup>Optional</sup> <a name="launchTemplateNameInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateNameInput"></a>

```java
public java.lang.String getLaunchTemplateNameInput();
```

- *Type:* java.lang.String

---

##### `versionInput`<sup>Optional</sup> <a name="versionInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.versionInput"></a>

```java
public java.lang.String getVersionInput();
```

- *Type:* java.lang.String

---

##### `launchTemplateId`<sup>Required</sup> <a name="launchTemplateId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateId"></a>

```java
public java.lang.String getLaunchTemplateId();
```

- *Type:* java.lang.String

---

##### `launchTemplateName`<sup>Required</sup> <a name="launchTemplateName" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateName"></a>

```java
public java.lang.String getLaunchTemplateName();
```

- *Type:* java.lang.String

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.version"></a>

```java
public java.lang.String getVersion();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.internalValue"></a>

```java
public AutoscalingUpdatePolicyLaunchTemplate|IResolvable getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a>|io.cdktn.cdktn.IResolvable

---


### AutoscalingUpdatePolicyRollingUpdateOutputReference <a name="AutoscalingUpdatePolicyRollingUpdateOutputReference" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.autoscaling_update_policy.AutoscalingUpdatePolicyRollingUpdateOutputReference;

new AutoscalingUpdatePolicyRollingUpdateOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetMaxBatchSize">resetMaxBatchSize</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetMinInstancesInService">resetMinInstancesInService</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetPauseTime">resetPauseTime</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetSuspendProcesses">resetSuspendProcesses</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetMaxBatchSize` <a name="resetMaxBatchSize" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetMaxBatchSize"></a>

```java
public void resetMaxBatchSize()
```

##### `resetMinInstancesInService` <a name="resetMinInstancesInService" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetMinInstancesInService"></a>

```java
public void resetMinInstancesInService()
```

##### `resetPauseTime` <a name="resetPauseTime" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetPauseTime"></a>

```java
public void resetPauseTime()
```

##### `resetSuspendProcesses` <a name="resetSuspendProcesses" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetSuspendProcesses"></a>

```java
public void resetSuspendProcesses()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.maxBatchSizeInput">maxBatchSizeInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.minInstancesInServiceInput">minInstancesInServiceInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.pauseTimeInput">pauseTimeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.suspendProcessesInput">suspendProcessesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.maxBatchSize">maxBatchSize</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.minInstancesInService">minInstancesInService</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.pauseTime">pauseTime</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.suspendProcesses">suspendProcesses</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a>\|io.cdktn.cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `maxBatchSizeInput`<sup>Optional</sup> <a name="maxBatchSizeInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.maxBatchSizeInput"></a>

```java
public java.lang.Number getMaxBatchSizeInput();
```

- *Type:* java.lang.Number

---

##### `minInstancesInServiceInput`<sup>Optional</sup> <a name="minInstancesInServiceInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.minInstancesInServiceInput"></a>

```java
public java.lang.Number getMinInstancesInServiceInput();
```

- *Type:* java.lang.Number

---

##### `pauseTimeInput`<sup>Optional</sup> <a name="pauseTimeInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.pauseTimeInput"></a>

```java
public java.lang.String getPauseTimeInput();
```

- *Type:* java.lang.String

---

##### `suspendProcessesInput`<sup>Optional</sup> <a name="suspendProcessesInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.suspendProcessesInput"></a>

```java
public java.util.List<java.lang.String> getSuspendProcessesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `maxBatchSize`<sup>Required</sup> <a name="maxBatchSize" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.maxBatchSize"></a>

```java
public java.lang.Number getMaxBatchSize();
```

- *Type:* java.lang.Number

---

##### `minInstancesInService`<sup>Required</sup> <a name="minInstancesInService" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.minInstancesInService"></a>

```java
public java.lang.Number getMinInstancesInService();
```

- *Type:* java.lang.Number

---

##### `pauseTime`<sup>Required</sup> <a name="pauseTime" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.pauseTime"></a>

```java
public java.lang.String getPauseTime();
```

- *Type:* java.lang.String

---

##### `suspendProcesses`<sup>Required</sup> <a name="suspendProcesses" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.suspendProcesses"></a>

```java
public java.util.List<java.lang.String> getSuspendProcesses();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.internalValue"></a>

```java
public AutoscalingUpdatePolicyRollingUpdate|IResolvable getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a>|io.cdktn.cdktn.IResolvable

---



