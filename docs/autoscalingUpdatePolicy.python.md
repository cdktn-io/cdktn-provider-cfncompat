# `autoscalingUpdatePolicy` Submodule <a name="`autoscalingUpdatePolicy` Submodule" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AutoscalingUpdatePolicy <a name="AutoscalingUpdatePolicy" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy | cfncompat_autoscaling_update_policy}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer"></a>

```python
from cdktn_provider_cfncompat import autoscaling_update_policy

autoscalingUpdatePolicy.AutoscalingUpdatePolicy(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  auto_scaling_group_name: str,
  triggers: typing.Mapping[str],
  instance_refresh: AutoscalingUpdatePolicyInstanceRefresh = None,
  launch_template: AutoscalingUpdatePolicyLaunchTemplate = None,
  mixed_instances_policy_json: str = None,
  rolling_update: AutoscalingUpdatePolicyRollingUpdate = None,
  timeout: typing.Union[int, float] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.autoScalingGroupName">auto_scaling_group_name</a></code> | <code>str</code> | Name of the Auto Scaling group to roll. Changing it replaces this resource (no roll). |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.triggers">triggers</a></code> | <code>typing.Mapping[str]</code> | The CloudFormation roll-trigger properties of the group rendered as strings (for RollingUpdate: launch configuration, launch template, subnets, placement group; |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.instanceRefresh">instance_refresh</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a></code> | CloudFormation `AutoScalingInstanceRefresh`, passed through with CloudFormation's defaults sent explicitly (they differ from the API's). |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.launchTemplate">launch_template</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a></code> | The launch template the group should run, passed as the refresh's desired configuration. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.mixedInstancesPolicyJson">mixed_instances_policy_json</a></code> | <code>str</code> | The group's `MixedInstancesPolicy` in CloudFormation's shape, as JSON (`jsonencode`), passed as the refresh's desired configuration. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.rollingUpdate">rolling_update</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a></code> | CloudFormation `AutoScalingRollingUpdate`, translated at apply time into instance refresh preferences against the group's live desired capacity. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.timeout">timeout</a></code> | <code>typing.Union[int, float]</code> | Seconds to wait for the refresh, 1-129600. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `auto_scaling_group_name`<sup>Required</sup> <a name="auto_scaling_group_name" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.autoScalingGroupName"></a>

- *Type:* str

Name of the Auto Scaling group to roll. Changing it replaces this resource (no roll).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#auto_scaling_group_name | AutoscalingUpdatePolicy#auto_scaling_group_name}

---

##### `triggers`<sup>Required</sup> <a name="triggers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.triggers"></a>

- *Type:* typing.Mapping[str]

The CloudFormation roll-trigger properties of the group rendered as strings (for RollingUpdate: launch configuration, launch template, subnets, placement group;

for InstanceRefresh also the mixed instances policy and availability zones). A change in any value rolls the group. With `rolling_update`, skip matching is used only when `launch_template` is the sole changed key: any other changed key replaces every instance, as CloudFormation does.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#triggers | AutoscalingUpdatePolicy#triggers}

---

##### `instance_refresh`<sup>Optional</sup> <a name="instance_refresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.instanceRefresh"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a>

CloudFormation `AutoScalingInstanceRefresh`, passed through with CloudFormation's defaults sent explicitly (they differ from the API's).

Exactly one of `rolling_update` and `instance_refresh`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#instance_refresh | AutoscalingUpdatePolicy#instance_refresh}

---

##### `launch_template`<sup>Optional</sup> <a name="launch_template" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.launchTemplate"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a>

The launch template the group should run, passed as the refresh's desired configuration.

Exactly one of `launch_template_id` and `launch_template_name`. Conflicts with `mixed_instances_policy_json`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#launch_template | AutoscalingUpdatePolicy#launch_template}

---

##### `mixed_instances_policy_json`<sup>Optional</sup> <a name="mixed_instances_policy_json" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.mixedInstancesPolicyJson"></a>

- *Type:* str

The group's `MixedInstancesPolicy` in CloudFormation's shape, as JSON (`jsonencode`), passed as the refresh's desired configuration.

Launch template versions in it follow the same rules as `launch_template.version`. Conflicts with `launch_template`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#mixed_instances_policy_json | AutoscalingUpdatePolicy#mixed_instances_policy_json}

---

##### `rolling_update`<sup>Optional</sup> <a name="rolling_update" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.rollingUpdate"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a>

CloudFormation `AutoScalingRollingUpdate`, translated at apply time into instance refresh preferences against the group's live desired capacity.

Exactly one of `rolling_update` and `instance_refresh`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#rolling_update | AutoscalingUpdatePolicy#rolling_update}

---

##### `timeout`<sup>Optional</sup> <a name="timeout" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.timeout"></a>

- *Type:* typing.Union[int, float]

Seconds to wait for the refresh, 1-129600.

Defaults to 129600 (36 hours, CloudFormation's bound). On expiry the refresh is rolled back (or cancelled) and the apply fails.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#timeout | AutoscalingUpdatePolicy#timeout}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putInstanceRefresh">put_instance_refresh</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putLaunchTemplate">put_launch_template</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putRollingUpdate">put_rolling_update</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetInstanceRefresh">reset_instance_refresh</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetLaunchTemplate">reset_launch_template</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetMixedInstancesPolicyJson">reset_mixed_instances_policy_json</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetRollingUpdate">reset_rolling_update</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetTimeout">reset_timeout</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.with"></a>

```python
def with(
  mixins: *IMixin
) -> IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_instance_refresh` <a name="put_instance_refresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putInstanceRefresh"></a>

```python
def put_instance_refresh(
  preferences: AutoscalingUpdatePolicyInstanceRefreshPreferences = None,
  strategy: str = None
) -> None
```

###### `preferences`<sup>Optional</sup> <a name="preferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putInstanceRefresh.parameter.preferences"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a>

Refresh preferences, CloudFormation field names.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#preferences | AutoscalingUpdatePolicy#preferences}

---

###### `strategy`<sup>Optional</sup> <a name="strategy" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putInstanceRefresh.parameter.strategy"></a>

- *Type:* str

`Rolling` (default) or `ReplaceRootVolume`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#strategy | AutoscalingUpdatePolicy#strategy}

---

##### `put_launch_template` <a name="put_launch_template" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putLaunchTemplate"></a>

```python
def put_launch_template(
  launch_template_id: str = None,
  launch_template_name: str = None,
  version: str = None
) -> None
```

###### `launch_template_id`<sup>Optional</sup> <a name="launch_template_id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putLaunchTemplate.parameter.launchTemplateId"></a>

- *Type:* str

Launch template id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#launch_template_id | AutoscalingUpdatePolicy#launch_template_id}

---

###### `launch_template_name`<sup>Optional</sup> <a name="launch_template_name" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putLaunchTemplate.parameter.launchTemplateName"></a>

- *Type:* str

Launch template name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#launch_template_name | AutoscalingUpdatePolicy#launch_template_name}

---

###### `version`<sup>Optional</sup> <a name="version" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putLaunchTemplate.parameter.version"></a>

- *Type:* str

Version number.

Unset means the latest version number, resolved at apply time. `$Latest` and `$Default` are refused because Auto Scaling does not allow rollback with them.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#version | AutoscalingUpdatePolicy#version}

---

##### `put_rolling_update` <a name="put_rolling_update" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putRollingUpdate"></a>

```python
def put_rolling_update(
  max_batch_size: typing.Union[int, float] = None,
  min_instances_in_service: typing.Union[int, float] = None,
  pause_time: str = None,
  suspend_processes: typing.List[str] = None
) -> None
```

###### `max_batch_size`<sup>Optional</sup> <a name="max_batch_size" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putRollingUpdate.parameter.maxBatchSize"></a>

- *Type:* typing.Union[int, float]

`MaxBatchSize`: instances replaced at a time. Defaults to 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#max_batch_size | AutoscalingUpdatePolicy#max_batch_size}

---

###### `min_instances_in_service`<sup>Optional</sup> <a name="min_instances_in_service" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putRollingUpdate.parameter.minInstancesInService"></a>

- *Type:* typing.Union[int, float]

`MinInstancesInService`: instances kept in service during the roll. Defaults to 0.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#min_instances_in_service | AutoscalingUpdatePolicy#min_instances_in_service}

---

###### `pause_time`<sup>Optional</sup> <a name="pause_time" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putRollingUpdate.parameter.pauseTime"></a>

- *Type:* str

`PauseTime`, ISO 8601 (`PT#H#M#S`, at most `PT1H`), sent as the refresh's instance warmup. Defaults to `PT0S`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#pause_time | AutoscalingUpdatePolicy#pause_time}

---

###### `suspend_processes`<sup>Optional</sup> <a name="suspend_processes" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putRollingUpdate.parameter.suspendProcesses"></a>

- *Type:* typing.List[str]

`SuspendProcesses`: suspended for the roll and always resumed after it.

`Launch`, `Terminate` and `InstanceRefresh` are skipped because the refresh needs them, and processes already suspended on the group are left alone.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#suspend_processes | AutoscalingUpdatePolicy#suspend_processes}

---

##### `reset_instance_refresh` <a name="reset_instance_refresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetInstanceRefresh"></a>

```python
def reset_instance_refresh() -> None
```

##### `reset_launch_template` <a name="reset_launch_template" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetLaunchTemplate"></a>

```python
def reset_launch_template() -> None
```

##### `reset_mixed_instances_policy_json` <a name="reset_mixed_instances_policy_json" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetMixedInstancesPolicyJson"></a>

```python
def reset_mixed_instances_policy_json() -> None
```

##### `reset_rolling_update` <a name="reset_rolling_update" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetRollingUpdate"></a>

```python
def reset_rolling_update() -> None
```

##### `reset_timeout` <a name="reset_timeout" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetTimeout"></a>

```python
def reset_timeout() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a AutoscalingUpdatePolicy resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isConstruct"></a>

```python
from cdktn_provider_cfncompat import autoscaling_update_policy

autoscalingUpdatePolicy.AutoscalingUpdatePolicy.is_construct(
  x: typing.Any
)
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

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformElement"></a>

```python
from cdktn_provider_cfncompat import autoscaling_update_policy

autoscalingUpdatePolicy.AutoscalingUpdatePolicy.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformResource"></a>

```python
from cdktn_provider_cfncompat import autoscaling_update_policy

autoscalingUpdatePolicy.AutoscalingUpdatePolicy.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport"></a>

```python
from cdktn_provider_cfncompat import autoscaling_update_policy

autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a AutoscalingUpdatePolicy resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the AutoscalingUpdatePolicy to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing AutoscalingUpdatePolicy that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the AutoscalingUpdatePolicy to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.instanceRefresh">instance_refresh</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference">AutoscalingUpdatePolicyInstanceRefreshOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastInstanceRefreshId">last_instance_refresh_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastStatus">last_status</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastStatusReason">last_status_reason</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.launchTemplate">launch_template</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference">AutoscalingUpdatePolicyLaunchTemplateOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.rollingUpdate">rolling_update</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference">AutoscalingUpdatePolicyRollingUpdateOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.autoScalingGroupNameInput">auto_scaling_group_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.instanceRefreshInput">instance_refresh_input</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.launchTemplateInput">launch_template_input</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.mixedInstancesPolicyJsonInput">mixed_instances_policy_json_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.rollingUpdateInput">rolling_update_input</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.timeoutInput">timeout_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.triggersInput">triggers_input</a></code> | <code>typing.Mapping[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.autoScalingGroupName">auto_scaling_group_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.mixedInstancesPolicyJson">mixed_instances_policy_json</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.timeout">timeout</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.triggers">triggers</a></code> | <code>typing.Mapping[str]</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `instance_refresh`<sup>Required</sup> <a name="instance_refresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.instanceRefresh"></a>

```python
instance_refresh: AutoscalingUpdatePolicyInstanceRefreshOutputReference
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference">AutoscalingUpdatePolicyInstanceRefreshOutputReference</a>

---

##### `last_instance_refresh_id`<sup>Required</sup> <a name="last_instance_refresh_id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastInstanceRefreshId"></a>

```python
last_instance_refresh_id: str
```

- *Type:* str

---

##### `last_status`<sup>Required</sup> <a name="last_status" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastStatus"></a>

```python
last_status: str
```

- *Type:* str

---

##### `last_status_reason`<sup>Required</sup> <a name="last_status_reason" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastStatusReason"></a>

```python
last_status_reason: str
```

- *Type:* str

---

##### `launch_template`<sup>Required</sup> <a name="launch_template" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.launchTemplate"></a>

```python
launch_template: AutoscalingUpdatePolicyLaunchTemplateOutputReference
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference">AutoscalingUpdatePolicyLaunchTemplateOutputReference</a>

---

##### `rolling_update`<sup>Required</sup> <a name="rolling_update" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.rollingUpdate"></a>

```python
rolling_update: AutoscalingUpdatePolicyRollingUpdateOutputReference
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference">AutoscalingUpdatePolicyRollingUpdateOutputReference</a>

---

##### `auto_scaling_group_name_input`<sup>Optional</sup> <a name="auto_scaling_group_name_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.autoScalingGroupNameInput"></a>

```python
auto_scaling_group_name_input: str
```

- *Type:* str

---

##### `instance_refresh_input`<sup>Optional</sup> <a name="instance_refresh_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.instanceRefreshInput"></a>

```python
instance_refresh_input: AutoscalingUpdatePolicyInstanceRefresh | IResolvable
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a> | cdktn.IResolvable

---

##### `launch_template_input`<sup>Optional</sup> <a name="launch_template_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.launchTemplateInput"></a>

```python
launch_template_input: AutoscalingUpdatePolicyLaunchTemplate | IResolvable
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a> | cdktn.IResolvable

---

##### `mixed_instances_policy_json_input`<sup>Optional</sup> <a name="mixed_instances_policy_json_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.mixedInstancesPolicyJsonInput"></a>

```python
mixed_instances_policy_json_input: str
```

- *Type:* str

---

##### `rolling_update_input`<sup>Optional</sup> <a name="rolling_update_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.rollingUpdateInput"></a>

```python
rolling_update_input: AutoscalingUpdatePolicyRollingUpdate | IResolvable
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a> | cdktn.IResolvable

---

##### `timeout_input`<sup>Optional</sup> <a name="timeout_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.timeoutInput"></a>

```python
timeout_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `triggers_input`<sup>Optional</sup> <a name="triggers_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.triggersInput"></a>

```python
triggers_input: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

---

##### `auto_scaling_group_name`<sup>Required</sup> <a name="auto_scaling_group_name" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.autoScalingGroupName"></a>

```python
auto_scaling_group_name: str
```

- *Type:* str

---

##### `mixed_instances_policy_json`<sup>Required</sup> <a name="mixed_instances_policy_json" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.mixedInstancesPolicyJson"></a>

```python
mixed_instances_policy_json: str
```

- *Type:* str

---

##### `timeout`<sup>Required</sup> <a name="timeout" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.timeout"></a>

```python
timeout: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `triggers`<sup>Required</sup> <a name="triggers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.triggers"></a>

```python
triggers: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### AutoscalingUpdatePolicyConfig <a name="AutoscalingUpdatePolicyConfig" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.Initializer"></a>

```python
from cdktn_provider_cfncompat import autoscaling_update_policy

autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  auto_scaling_group_name: str,
  triggers: typing.Mapping[str],
  instance_refresh: AutoscalingUpdatePolicyInstanceRefresh = None,
  launch_template: AutoscalingUpdatePolicyLaunchTemplate = None,
  mixed_instances_policy_json: str = None,
  rolling_update: AutoscalingUpdatePolicyRollingUpdate = None,
  timeout: typing.Union[int, float] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.autoScalingGroupName">auto_scaling_group_name</a></code> | <code>str</code> | Name of the Auto Scaling group to roll. Changing it replaces this resource (no roll). |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.triggers">triggers</a></code> | <code>typing.Mapping[str]</code> | The CloudFormation roll-trigger properties of the group rendered as strings (for RollingUpdate: launch configuration, launch template, subnets, placement group; |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.instanceRefresh">instance_refresh</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a></code> | CloudFormation `AutoScalingInstanceRefresh`, passed through with CloudFormation's defaults sent explicitly (they differ from the API's). |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.launchTemplate">launch_template</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a></code> | The launch template the group should run, passed as the refresh's desired configuration. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.mixedInstancesPolicyJson">mixed_instances_policy_json</a></code> | <code>str</code> | The group's `MixedInstancesPolicy` in CloudFormation's shape, as JSON (`jsonencode`), passed as the refresh's desired configuration. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.rollingUpdate">rolling_update</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a></code> | CloudFormation `AutoScalingRollingUpdate`, translated at apply time into instance refresh preferences against the group's live desired capacity. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.timeout">timeout</a></code> | <code>typing.Union[int, float]</code> | Seconds to wait for the refresh, 1-129600. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `auto_scaling_group_name`<sup>Required</sup> <a name="auto_scaling_group_name" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.autoScalingGroupName"></a>

```python
auto_scaling_group_name: str
```

- *Type:* str

Name of the Auto Scaling group to roll. Changing it replaces this resource (no roll).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#auto_scaling_group_name | AutoscalingUpdatePolicy#auto_scaling_group_name}

---

##### `triggers`<sup>Required</sup> <a name="triggers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.triggers"></a>

```python
triggers: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

The CloudFormation roll-trigger properties of the group rendered as strings (for RollingUpdate: launch configuration, launch template, subnets, placement group;

for InstanceRefresh also the mixed instances policy and availability zones). A change in any value rolls the group. With `rolling_update`, skip matching is used only when `launch_template` is the sole changed key: any other changed key replaces every instance, as CloudFormation does.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#triggers | AutoscalingUpdatePolicy#triggers}

---

##### `instance_refresh`<sup>Optional</sup> <a name="instance_refresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.instanceRefresh"></a>

```python
instance_refresh: AutoscalingUpdatePolicyInstanceRefresh
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a>

CloudFormation `AutoScalingInstanceRefresh`, passed through with CloudFormation's defaults sent explicitly (they differ from the API's).

Exactly one of `rolling_update` and `instance_refresh`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#instance_refresh | AutoscalingUpdatePolicy#instance_refresh}

---

##### `launch_template`<sup>Optional</sup> <a name="launch_template" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.launchTemplate"></a>

```python
launch_template: AutoscalingUpdatePolicyLaunchTemplate
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a>

The launch template the group should run, passed as the refresh's desired configuration.

Exactly one of `launch_template_id` and `launch_template_name`. Conflicts with `mixed_instances_policy_json`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#launch_template | AutoscalingUpdatePolicy#launch_template}

---

##### `mixed_instances_policy_json`<sup>Optional</sup> <a name="mixed_instances_policy_json" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.mixedInstancesPolicyJson"></a>

```python
mixed_instances_policy_json: str
```

- *Type:* str

The group's `MixedInstancesPolicy` in CloudFormation's shape, as JSON (`jsonencode`), passed as the refresh's desired configuration.

Launch template versions in it follow the same rules as `launch_template.version`. Conflicts with `launch_template`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#mixed_instances_policy_json | AutoscalingUpdatePolicy#mixed_instances_policy_json}

---

##### `rolling_update`<sup>Optional</sup> <a name="rolling_update" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.rollingUpdate"></a>

```python
rolling_update: AutoscalingUpdatePolicyRollingUpdate
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a>

CloudFormation `AutoScalingRollingUpdate`, translated at apply time into instance refresh preferences against the group's live desired capacity.

Exactly one of `rolling_update` and `instance_refresh`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#rolling_update | AutoscalingUpdatePolicy#rolling_update}

---

##### `timeout`<sup>Optional</sup> <a name="timeout" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.timeout"></a>

```python
timeout: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Seconds to wait for the refresh, 1-129600.

Defaults to 129600 (36 hours, CloudFormation's bound). On expiry the refresh is rolled back (or cancelled) and the apply fails.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#timeout | AutoscalingUpdatePolicy#timeout}

---

### AutoscalingUpdatePolicyInstanceRefresh <a name="AutoscalingUpdatePolicyInstanceRefresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh.Initializer"></a>

```python
from cdktn_provider_cfncompat import autoscaling_update_policy

autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh(
  preferences: AutoscalingUpdatePolicyInstanceRefreshPreferences = None,
  strategy: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh.property.preferences">preferences</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a></code> | Refresh preferences, CloudFormation field names. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh.property.strategy">strategy</a></code> | <code>str</code> | `Rolling` (default) or `ReplaceRootVolume`. |

---

##### `preferences`<sup>Optional</sup> <a name="preferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh.property.preferences"></a>

```python
preferences: AutoscalingUpdatePolicyInstanceRefreshPreferences
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a>

Refresh preferences, CloudFormation field names.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#preferences | AutoscalingUpdatePolicy#preferences}

---

##### `strategy`<sup>Optional</sup> <a name="strategy" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh.property.strategy"></a>

```python
strategy: str
```

- *Type:* str

`Rolling` (default) or `ReplaceRootVolume`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#strategy | AutoscalingUpdatePolicy#strategy}

---

### AutoscalingUpdatePolicyInstanceRefreshPreferences <a name="AutoscalingUpdatePolicyInstanceRefreshPreferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.Initializer"></a>

```python
from cdktn_provider_cfncompat import autoscaling_update_policy

autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences(
  alarm_specification: AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification = None,
  bake_time: typing.Union[int, float] = None,
  checkpoint_delay: typing.Union[int, float] = None,
  checkpoint_percentages: typing.List[typing.Union[int, float]] = None,
  instance_warmup: typing.Union[int, float] = None,
  max_healthy_percentage: typing.Union[int, float] = None,
  min_healthy_percentage: typing.Union[int, float] = None,
  scale_in_protected_instances: str = None,
  skip_matching: bool | IResolvable = None,
  standby_instances: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.alarmSpecification">alarm_specification</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a></code> | CloudWatch alarms that fail the refresh (and so roll it back) when they go into ALARM. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.bakeTime">bake_time</a></code> | <code>typing.Union[int, float]</code> | Seconds. Defaults to 0. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.checkpointDelay">checkpoint_delay</a></code> | <code>typing.Union[int, float]</code> | Seconds; requires `checkpoint_percentages`. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.checkpointPercentages">checkpoint_percentages</a></code> | <code>typing.List[typing.Union[int, float]]</code> | Strictly ascending, 1-100. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.instanceWarmup">instance_warmup</a></code> | <code>typing.Union[int, float]</code> | Seconds. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.maxHealthyPercentage">max_healthy_percentage</a></code> | <code>typing.Union[int, float]</code> | 100-200, at most 100 above `min_healthy_percentage`, which it requires. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.minHealthyPercentage">min_healthy_percentage</a></code> | <code>typing.Union[int, float]</code> | 0-100. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.scaleInProtectedInstances">scale_in_protected_instances</a></code> | <code>str</code> | `Refresh`, `Ignore` or `Wait`. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.skipMatching">skip_matching</a></code> | <code>bool \| cdktn.IResolvable</code> | Defaults to `true` (CloudFormation's default; the API's is `false`). |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.standbyInstances">standby_instances</a></code> | <code>str</code> | `Terminate`, `Ignore` or `Wait`. |

---

##### `alarm_specification`<sup>Optional</sup> <a name="alarm_specification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.alarmSpecification"></a>

```python
alarm_specification: AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a>

CloudWatch alarms that fail the refresh (and so roll it back) when they go into ALARM.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#alarm_specification | AutoscalingUpdatePolicy#alarm_specification}

---

##### `bake_time`<sup>Optional</sup> <a name="bake_time" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.bakeTime"></a>

```python
bake_time: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Seconds. Defaults to 0.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#bake_time | AutoscalingUpdatePolicy#bake_time}

---

##### `checkpoint_delay`<sup>Optional</sup> <a name="checkpoint_delay" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.checkpointDelay"></a>

```python
checkpoint_delay: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Seconds; requires `checkpoint_percentages`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#checkpoint_delay | AutoscalingUpdatePolicy#checkpoint_delay}

---

##### `checkpoint_percentages`<sup>Optional</sup> <a name="checkpoint_percentages" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.checkpointPercentages"></a>

```python
checkpoint_percentages: typing.List[typing.Union[int, float]]
```

- *Type:* typing.List[typing.Union[int, float]]

Strictly ascending, 1-100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#checkpoint_percentages | AutoscalingUpdatePolicy#checkpoint_percentages}

---

##### `instance_warmup`<sup>Optional</sup> <a name="instance_warmup" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.instanceWarmup"></a>

```python
instance_warmup: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#instance_warmup | AutoscalingUpdatePolicy#instance_warmup}

---

##### `max_healthy_percentage`<sup>Optional</sup> <a name="max_healthy_percentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.maxHealthyPercentage"></a>

```python
max_healthy_percentage: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

100-200, at most 100 above `min_healthy_percentage`, which it requires.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#max_healthy_percentage | AutoscalingUpdatePolicy#max_healthy_percentage}

---

##### `min_healthy_percentage`<sup>Optional</sup> <a name="min_healthy_percentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.minHealthyPercentage"></a>

```python
min_healthy_percentage: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

0-100.

When neither healthy percentage is set, both come from the group's instance maintenance policy, else 100/110 (`Rolling`) or 90/100 (`ReplaceRootVolume`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#min_healthy_percentage | AutoscalingUpdatePolicy#min_healthy_percentage}

---

##### `scale_in_protected_instances`<sup>Optional</sup> <a name="scale_in_protected_instances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.scaleInProtectedInstances"></a>

```python
scale_in_protected_instances: str
```

- *Type:* str

`Refresh`, `Ignore` or `Wait`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#scale_in_protected_instances | AutoscalingUpdatePolicy#scale_in_protected_instances}

---

##### `skip_matching`<sup>Optional</sup> <a name="skip_matching" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.skipMatching"></a>

```python
skip_matching: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Defaults to `true` (CloudFormation's default; the API's is `false`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#skip_matching | AutoscalingUpdatePolicy#skip_matching}

---

##### `standby_instances`<sup>Optional</sup> <a name="standby_instances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.standbyInstances"></a>

```python
standby_instances: str
```

- *Type:* str

`Terminate`, `Ignore` or `Wait`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#standby_instances | AutoscalingUpdatePolicy#standby_instances}

---

### AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification <a name="AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification.Initializer"></a>

```python
from cdktn_provider_cfncompat import autoscaling_update_policy

autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification(
  alarms: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification.property.alarms">alarms</a></code> | <code>typing.List[str]</code> | Alarm names, at most 10. |

---

##### `alarms`<sup>Optional</sup> <a name="alarms" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification.property.alarms"></a>

```python
alarms: typing.List[str]
```

- *Type:* typing.List[str]

Alarm names, at most 10.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#alarms | AutoscalingUpdatePolicy#alarms}

---

### AutoscalingUpdatePolicyLaunchTemplate <a name="AutoscalingUpdatePolicyLaunchTemplate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.Initializer"></a>

```python
from cdktn_provider_cfncompat import autoscaling_update_policy

autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate(
  launch_template_id: str = None,
  launch_template_name: str = None,
  version: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.launchTemplateId">launch_template_id</a></code> | <code>str</code> | Launch template id. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.launchTemplateName">launch_template_name</a></code> | <code>str</code> | Launch template name. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.version">version</a></code> | <code>str</code> | Version number. |

---

##### `launch_template_id`<sup>Optional</sup> <a name="launch_template_id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.launchTemplateId"></a>

```python
launch_template_id: str
```

- *Type:* str

Launch template id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#launch_template_id | AutoscalingUpdatePolicy#launch_template_id}

---

##### `launch_template_name`<sup>Optional</sup> <a name="launch_template_name" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.launchTemplateName"></a>

```python
launch_template_name: str
```

- *Type:* str

Launch template name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#launch_template_name | AutoscalingUpdatePolicy#launch_template_name}

---

##### `version`<sup>Optional</sup> <a name="version" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.version"></a>

```python
version: str
```

- *Type:* str

Version number.

Unset means the latest version number, resolved at apply time. `$Latest` and `$Default` are refused because Auto Scaling does not allow rollback with them.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#version | AutoscalingUpdatePolicy#version}

---

### AutoscalingUpdatePolicyRollingUpdate <a name="AutoscalingUpdatePolicyRollingUpdate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.Initializer"></a>

```python
from cdktn_provider_cfncompat import autoscaling_update_policy

autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate(
  max_batch_size: typing.Union[int, float] = None,
  min_instances_in_service: typing.Union[int, float] = None,
  pause_time: str = None,
  suspend_processes: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.maxBatchSize">max_batch_size</a></code> | <code>typing.Union[int, float]</code> | `MaxBatchSize`: instances replaced at a time. Defaults to 1. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.minInstancesInService">min_instances_in_service</a></code> | <code>typing.Union[int, float]</code> | `MinInstancesInService`: instances kept in service during the roll. Defaults to 0. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.pauseTime">pause_time</a></code> | <code>str</code> | `PauseTime`, ISO 8601 (`PT#H#M#S`, at most `PT1H`), sent as the refresh's instance warmup. Defaults to `PT0S`. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.suspendProcesses">suspend_processes</a></code> | <code>typing.List[str]</code> | `SuspendProcesses`: suspended for the roll and always resumed after it. |

---

##### `max_batch_size`<sup>Optional</sup> <a name="max_batch_size" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.maxBatchSize"></a>

```python
max_batch_size: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

`MaxBatchSize`: instances replaced at a time. Defaults to 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#max_batch_size | AutoscalingUpdatePolicy#max_batch_size}

---

##### `min_instances_in_service`<sup>Optional</sup> <a name="min_instances_in_service" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.minInstancesInService"></a>

```python
min_instances_in_service: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

`MinInstancesInService`: instances kept in service during the roll. Defaults to 0.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#min_instances_in_service | AutoscalingUpdatePolicy#min_instances_in_service}

---

##### `pause_time`<sup>Optional</sup> <a name="pause_time" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.pauseTime"></a>

```python
pause_time: str
```

- *Type:* str

`PauseTime`, ISO 8601 (`PT#H#M#S`, at most `PT1H`), sent as the refresh's instance warmup. Defaults to `PT0S`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#pause_time | AutoscalingUpdatePolicy#pause_time}

---

##### `suspend_processes`<sup>Optional</sup> <a name="suspend_processes" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.suspendProcesses"></a>

```python
suspend_processes: typing.List[str]
```

- *Type:* typing.List[str]

`SuspendProcesses`: suspended for the roll and always resumed after it.

`Launch`, `Terminate` and `InstanceRefresh` are skipped because the refresh needs them, and processes already suspended on the group are left alone.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#suspend_processes | AutoscalingUpdatePolicy#suspend_processes}

---

## Classes <a name="Classes" id="Classes"></a>

### AutoscalingUpdatePolicyInstanceRefreshOutputReference <a name="AutoscalingUpdatePolicyInstanceRefreshOutputReference" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.Initializer"></a>

```python
from cdktn_provider_cfncompat import autoscaling_update_policy

autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences">put_preferences</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resetPreferences">reset_preferences</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resetStrategy">reset_strategy</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_preferences` <a name="put_preferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences"></a>

```python
def put_preferences(
  alarm_specification: AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification = None,
  bake_time: typing.Union[int, float] = None,
  checkpoint_delay: typing.Union[int, float] = None,
  checkpoint_percentages: typing.List[typing.Union[int, float]] = None,
  instance_warmup: typing.Union[int, float] = None,
  max_healthy_percentage: typing.Union[int, float] = None,
  min_healthy_percentage: typing.Union[int, float] = None,
  scale_in_protected_instances: str = None,
  skip_matching: bool | IResolvable = None,
  standby_instances: str = None
) -> None
```

###### `alarm_specification`<sup>Optional</sup> <a name="alarm_specification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences.parameter.alarmSpecification"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a>

CloudWatch alarms that fail the refresh (and so roll it back) when they go into ALARM.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#alarm_specification | AutoscalingUpdatePolicy#alarm_specification}

---

###### `bake_time`<sup>Optional</sup> <a name="bake_time" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences.parameter.bakeTime"></a>

- *Type:* typing.Union[int, float]

Seconds. Defaults to 0.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#bake_time | AutoscalingUpdatePolicy#bake_time}

---

###### `checkpoint_delay`<sup>Optional</sup> <a name="checkpoint_delay" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences.parameter.checkpointDelay"></a>

- *Type:* typing.Union[int, float]

Seconds; requires `checkpoint_percentages`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#checkpoint_delay | AutoscalingUpdatePolicy#checkpoint_delay}

---

###### `checkpoint_percentages`<sup>Optional</sup> <a name="checkpoint_percentages" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences.parameter.checkpointPercentages"></a>

- *Type:* typing.List[typing.Union[int, float]]

Strictly ascending, 1-100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#checkpoint_percentages | AutoscalingUpdatePolicy#checkpoint_percentages}

---

###### `instance_warmup`<sup>Optional</sup> <a name="instance_warmup" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences.parameter.instanceWarmup"></a>

- *Type:* typing.Union[int, float]

Seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#instance_warmup | AutoscalingUpdatePolicy#instance_warmup}

---

###### `max_healthy_percentage`<sup>Optional</sup> <a name="max_healthy_percentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences.parameter.maxHealthyPercentage"></a>

- *Type:* typing.Union[int, float]

100-200, at most 100 above `min_healthy_percentage`, which it requires.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#max_healthy_percentage | AutoscalingUpdatePolicy#max_healthy_percentage}

---

###### `min_healthy_percentage`<sup>Optional</sup> <a name="min_healthy_percentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences.parameter.minHealthyPercentage"></a>

- *Type:* typing.Union[int, float]

0-100.

When neither healthy percentage is set, both come from the group's instance maintenance policy, else 100/110 (`Rolling`) or 90/100 (`ReplaceRootVolume`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#min_healthy_percentage | AutoscalingUpdatePolicy#min_healthy_percentage}

---

###### `scale_in_protected_instances`<sup>Optional</sup> <a name="scale_in_protected_instances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences.parameter.scaleInProtectedInstances"></a>

- *Type:* str

`Refresh`, `Ignore` or `Wait`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#scale_in_protected_instances | AutoscalingUpdatePolicy#scale_in_protected_instances}

---

###### `skip_matching`<sup>Optional</sup> <a name="skip_matching" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences.parameter.skipMatching"></a>

- *Type:* bool | cdktn.IResolvable

Defaults to `true` (CloudFormation's default; the API's is `false`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#skip_matching | AutoscalingUpdatePolicy#skip_matching}

---

###### `standby_instances`<sup>Optional</sup> <a name="standby_instances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences.parameter.standbyInstances"></a>

- *Type:* str

`Terminate`, `Ignore` or `Wait`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#standby_instances | AutoscalingUpdatePolicy#standby_instances}

---

##### `reset_preferences` <a name="reset_preferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resetPreferences"></a>

```python
def reset_preferences() -> None
```

##### `reset_strategy` <a name="reset_strategy" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resetStrategy"></a>

```python
def reset_strategy() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.preferences">preferences</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference">AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.preferencesInput">preferences_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.strategyInput">strategy_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.strategy">strategy</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `preferences`<sup>Required</sup> <a name="preferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.preferences"></a>

```python
preferences: AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference">AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference</a>

---

##### `preferences_input`<sup>Optional</sup> <a name="preferences_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.preferencesInput"></a>

```python
preferences_input: IResolvable | AutoscalingUpdatePolicyInstanceRefreshPreferences
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a>

---

##### `strategy_input`<sup>Optional</sup> <a name="strategy_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.strategyInput"></a>

```python
strategy_input: str
```

- *Type:* str

---

##### `strategy`<sup>Required</sup> <a name="strategy" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.strategy"></a>

```python
strategy: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.internalValue"></a>

```python
internal_value: AutoscalingUpdatePolicyInstanceRefresh | IResolvable
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a> | cdktn.IResolvable

---


### AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference <a name="AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.Initializer"></a>

```python
from cdktn_provider_cfncompat import autoscaling_update_policy

autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.resetAlarms">reset_alarms</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_alarms` <a name="reset_alarms" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.resetAlarms"></a>

```python
def reset_alarms() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.alarmsInput">alarms_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.alarms">alarms</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `alarms_input`<sup>Optional</sup> <a name="alarms_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.alarmsInput"></a>

```python
alarms_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `alarms`<sup>Required</sup> <a name="alarms" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.alarms"></a>

```python
alarms: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.internalValue"></a>

```python
internal_value: AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification | IResolvable
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a> | cdktn.IResolvable

---


### AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference <a name="AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.Initializer"></a>

```python
from cdktn_provider_cfncompat import autoscaling_update_policy

autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.putAlarmSpecification">put_alarm_specification</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetAlarmSpecification">reset_alarm_specification</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetBakeTime">reset_bake_time</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetCheckpointDelay">reset_checkpoint_delay</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetCheckpointPercentages">reset_checkpoint_percentages</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetInstanceWarmup">reset_instance_warmup</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetMaxHealthyPercentage">reset_max_healthy_percentage</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetMinHealthyPercentage">reset_min_healthy_percentage</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetScaleInProtectedInstances">reset_scale_in_protected_instances</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetSkipMatching">reset_skip_matching</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetStandbyInstances">reset_standby_instances</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_alarm_specification` <a name="put_alarm_specification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.putAlarmSpecification"></a>

```python
def put_alarm_specification(
  alarms: typing.List[str] = None
) -> None
```

###### `alarms`<sup>Optional</sup> <a name="alarms" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.putAlarmSpecification.parameter.alarms"></a>

- *Type:* typing.List[str]

Alarm names, at most 10.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#alarms | AutoscalingUpdatePolicy#alarms}

---

##### `reset_alarm_specification` <a name="reset_alarm_specification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetAlarmSpecification"></a>

```python
def reset_alarm_specification() -> None
```

##### `reset_bake_time` <a name="reset_bake_time" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetBakeTime"></a>

```python
def reset_bake_time() -> None
```

##### `reset_checkpoint_delay` <a name="reset_checkpoint_delay" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetCheckpointDelay"></a>

```python
def reset_checkpoint_delay() -> None
```

##### `reset_checkpoint_percentages` <a name="reset_checkpoint_percentages" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetCheckpointPercentages"></a>

```python
def reset_checkpoint_percentages() -> None
```

##### `reset_instance_warmup` <a name="reset_instance_warmup" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetInstanceWarmup"></a>

```python
def reset_instance_warmup() -> None
```

##### `reset_max_healthy_percentage` <a name="reset_max_healthy_percentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetMaxHealthyPercentage"></a>

```python
def reset_max_healthy_percentage() -> None
```

##### `reset_min_healthy_percentage` <a name="reset_min_healthy_percentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetMinHealthyPercentage"></a>

```python
def reset_min_healthy_percentage() -> None
```

##### `reset_scale_in_protected_instances` <a name="reset_scale_in_protected_instances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetScaleInProtectedInstances"></a>

```python
def reset_scale_in_protected_instances() -> None
```

##### `reset_skip_matching` <a name="reset_skip_matching" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetSkipMatching"></a>

```python
def reset_skip_matching() -> None
```

##### `reset_standby_instances` <a name="reset_standby_instances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetStandbyInstances"></a>

```python
def reset_standby_instances() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.alarmSpecification">alarm_specification</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.alarmSpecificationInput">alarm_specification_input</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.bakeTimeInput">bake_time_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointDelayInput">checkpoint_delay_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointPercentagesInput">checkpoint_percentages_input</a></code> | <code>typing.List[typing.Union[int, float]]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.instanceWarmupInput">instance_warmup_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.maxHealthyPercentageInput">max_healthy_percentage_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.minHealthyPercentageInput">min_healthy_percentage_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.scaleInProtectedInstancesInput">scale_in_protected_instances_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.skipMatchingInput">skip_matching_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.standbyInstancesInput">standby_instances_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.bakeTime">bake_time</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointDelay">checkpoint_delay</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointPercentages">checkpoint_percentages</a></code> | <code>typing.List[typing.Union[int, float]]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.instanceWarmup">instance_warmup</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.maxHealthyPercentage">max_healthy_percentage</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.minHealthyPercentage">min_healthy_percentage</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.scaleInProtectedInstances">scale_in_protected_instances</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.skipMatching">skip_matching</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.standbyInstances">standby_instances</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `alarm_specification`<sup>Required</sup> <a name="alarm_specification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.alarmSpecification"></a>

```python
alarm_specification: AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference</a>

---

##### `alarm_specification_input`<sup>Optional</sup> <a name="alarm_specification_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.alarmSpecificationInput"></a>

```python
alarm_specification_input: AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification | IResolvable
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a> | cdktn.IResolvable

---

##### `bake_time_input`<sup>Optional</sup> <a name="bake_time_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.bakeTimeInput"></a>

```python
bake_time_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `checkpoint_delay_input`<sup>Optional</sup> <a name="checkpoint_delay_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointDelayInput"></a>

```python
checkpoint_delay_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `checkpoint_percentages_input`<sup>Optional</sup> <a name="checkpoint_percentages_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointPercentagesInput"></a>

```python
checkpoint_percentages_input: typing.List[typing.Union[int, float]]
```

- *Type:* typing.List[typing.Union[int, float]]

---

##### `instance_warmup_input`<sup>Optional</sup> <a name="instance_warmup_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.instanceWarmupInput"></a>

```python
instance_warmup_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `max_healthy_percentage_input`<sup>Optional</sup> <a name="max_healthy_percentage_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.maxHealthyPercentageInput"></a>

```python
max_healthy_percentage_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `min_healthy_percentage_input`<sup>Optional</sup> <a name="min_healthy_percentage_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.minHealthyPercentageInput"></a>

```python
min_healthy_percentage_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `scale_in_protected_instances_input`<sup>Optional</sup> <a name="scale_in_protected_instances_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.scaleInProtectedInstancesInput"></a>

```python
scale_in_protected_instances_input: str
```

- *Type:* str

---

##### `skip_matching_input`<sup>Optional</sup> <a name="skip_matching_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.skipMatchingInput"></a>

```python
skip_matching_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `standby_instances_input`<sup>Optional</sup> <a name="standby_instances_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.standbyInstancesInput"></a>

```python
standby_instances_input: str
```

- *Type:* str

---

##### `bake_time`<sup>Required</sup> <a name="bake_time" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.bakeTime"></a>

```python
bake_time: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `checkpoint_delay`<sup>Required</sup> <a name="checkpoint_delay" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointDelay"></a>

```python
checkpoint_delay: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `checkpoint_percentages`<sup>Required</sup> <a name="checkpoint_percentages" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointPercentages"></a>

```python
checkpoint_percentages: typing.List[typing.Union[int, float]]
```

- *Type:* typing.List[typing.Union[int, float]]

---

##### `instance_warmup`<sup>Required</sup> <a name="instance_warmup" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.instanceWarmup"></a>

```python
instance_warmup: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `max_healthy_percentage`<sup>Required</sup> <a name="max_healthy_percentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.maxHealthyPercentage"></a>

```python
max_healthy_percentage: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `min_healthy_percentage`<sup>Required</sup> <a name="min_healthy_percentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.minHealthyPercentage"></a>

```python
min_healthy_percentage: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `scale_in_protected_instances`<sup>Required</sup> <a name="scale_in_protected_instances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.scaleInProtectedInstances"></a>

```python
scale_in_protected_instances: str
```

- *Type:* str

---

##### `skip_matching`<sup>Required</sup> <a name="skip_matching" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.skipMatching"></a>

```python
skip_matching: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `standby_instances`<sup>Required</sup> <a name="standby_instances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.standbyInstances"></a>

```python
standby_instances: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | AutoscalingUpdatePolicyInstanceRefreshPreferences
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a>

---


### AutoscalingUpdatePolicyLaunchTemplateOutputReference <a name="AutoscalingUpdatePolicyLaunchTemplateOutputReference" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.Initializer"></a>

```python
from cdktn_provider_cfncompat import autoscaling_update_policy

autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetLaunchTemplateId">reset_launch_template_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetLaunchTemplateName">reset_launch_template_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetVersion">reset_version</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_launch_template_id` <a name="reset_launch_template_id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetLaunchTemplateId"></a>

```python
def reset_launch_template_id() -> None
```

##### `reset_launch_template_name` <a name="reset_launch_template_name" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetLaunchTemplateName"></a>

```python
def reset_launch_template_name() -> None
```

##### `reset_version` <a name="reset_version" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetVersion"></a>

```python
def reset_version() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateIdInput">launch_template_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateNameInput">launch_template_name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.versionInput">version_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateId">launch_template_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateName">launch_template_name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.version">version</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `launch_template_id_input`<sup>Optional</sup> <a name="launch_template_id_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateIdInput"></a>

```python
launch_template_id_input: str
```

- *Type:* str

---

##### `launch_template_name_input`<sup>Optional</sup> <a name="launch_template_name_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateNameInput"></a>

```python
launch_template_name_input: str
```

- *Type:* str

---

##### `version_input`<sup>Optional</sup> <a name="version_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.versionInput"></a>

```python
version_input: str
```

- *Type:* str

---

##### `launch_template_id`<sup>Required</sup> <a name="launch_template_id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateId"></a>

```python
launch_template_id: str
```

- *Type:* str

---

##### `launch_template_name`<sup>Required</sup> <a name="launch_template_name" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateName"></a>

```python
launch_template_name: str
```

- *Type:* str

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.version"></a>

```python
version: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.internalValue"></a>

```python
internal_value: AutoscalingUpdatePolicyLaunchTemplate | IResolvable
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a> | cdktn.IResolvable

---


### AutoscalingUpdatePolicyRollingUpdateOutputReference <a name="AutoscalingUpdatePolicyRollingUpdateOutputReference" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.Initializer"></a>

```python
from cdktn_provider_cfncompat import autoscaling_update_policy

autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetMaxBatchSize">reset_max_batch_size</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetMinInstancesInService">reset_min_instances_in_service</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetPauseTime">reset_pause_time</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetSuspendProcesses">reset_suspend_processes</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_max_batch_size` <a name="reset_max_batch_size" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetMaxBatchSize"></a>

```python
def reset_max_batch_size() -> None
```

##### `reset_min_instances_in_service` <a name="reset_min_instances_in_service" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetMinInstancesInService"></a>

```python
def reset_min_instances_in_service() -> None
```

##### `reset_pause_time` <a name="reset_pause_time" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetPauseTime"></a>

```python
def reset_pause_time() -> None
```

##### `reset_suspend_processes` <a name="reset_suspend_processes" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetSuspendProcesses"></a>

```python
def reset_suspend_processes() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.maxBatchSizeInput">max_batch_size_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.minInstancesInServiceInput">min_instances_in_service_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.pauseTimeInput">pause_time_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.suspendProcessesInput">suspend_processes_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.maxBatchSize">max_batch_size</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.minInstancesInService">min_instances_in_service</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.pauseTime">pause_time</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.suspendProcesses">suspend_processes</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `max_batch_size_input`<sup>Optional</sup> <a name="max_batch_size_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.maxBatchSizeInput"></a>

```python
max_batch_size_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `min_instances_in_service_input`<sup>Optional</sup> <a name="min_instances_in_service_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.minInstancesInServiceInput"></a>

```python
min_instances_in_service_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `pause_time_input`<sup>Optional</sup> <a name="pause_time_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.pauseTimeInput"></a>

```python
pause_time_input: str
```

- *Type:* str

---

##### `suspend_processes_input`<sup>Optional</sup> <a name="suspend_processes_input" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.suspendProcessesInput"></a>

```python
suspend_processes_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `max_batch_size`<sup>Required</sup> <a name="max_batch_size" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.maxBatchSize"></a>

```python
max_batch_size: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `min_instances_in_service`<sup>Required</sup> <a name="min_instances_in_service" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.minInstancesInService"></a>

```python
min_instances_in_service: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `pause_time`<sup>Required</sup> <a name="pause_time" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.pauseTime"></a>

```python
pause_time: str
```

- *Type:* str

---

##### `suspend_processes`<sup>Required</sup> <a name="suspend_processes" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.suspendProcesses"></a>

```python
suspend_processes: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.internalValue"></a>

```python
internal_value: AutoscalingUpdatePolicyRollingUpdate | IResolvable
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a> | cdktn.IResolvable

---



