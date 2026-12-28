# `waitCondition` Submodule <a name="`waitCondition` Submodule" id="@cdktn/provider-cfncompat.waitCondition"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### WaitCondition <a name="WaitCondition" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition | cfncompat_wait_condition}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer"></a>

```python
from cdktn_provider_cfncompat import wait_condition

waitCondition.WaitCondition(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  handle_id: str,
  signal_count: typing.Union[int, float] = None,
  target: WaitConditionTarget = None,
  timeout: typing.Union[int, float] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.handleId">handle_id</a></code> | <code>str</code> | `cfncompat_wait_condition_handle.<name>.id`. The id's key records when the handle's URL expires; Create errors before waiting when that is earlier than the end of the timeout, and names both times. Changing it replaces the wait. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.signalCount">signal_count</a></code> | <code>typing.Union[int, float]</code> | CloudFormation `Count`: SUCCESS signals required, at least 1. Defaults to 1. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.target">target</a></code> | <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget">WaitConditionTarget</a></code> | The resource whose CreationPolicy this is. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.timeout">timeout</a></code> | <code>typing.Union[int, float]</code> | Seconds to wait, 1-43200 (CloudFormation's 12-hour maximum). Defaults to 300 (`PT5M`, the CreationPolicy default). |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `handle_id`<sup>Required</sup> <a name="handle_id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.handleId"></a>

- *Type:* str

`cfncompat_wait_condition_handle.<name>.id`. The id's key records when the handle's URL expires; Create errors before waiting when that is earlier than the end of the timeout, and names both times. Changing it replaces the wait.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#handle_id | WaitCondition#handle_id}

---

##### `signal_count`<sup>Optional</sup> <a name="signal_count" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.signalCount"></a>

- *Type:* typing.Union[int, float]

CloudFormation `Count`: SUCCESS signals required, at least 1. Defaults to 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#signal_count | WaitCondition#signal_count}

---

##### `target`<sup>Optional</sup> <a name="target" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.target"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget">WaitConditionTarget</a>

The resource whose CreationPolicy this is.

Omit for a plain WaitCondition. Adding, removing or changing `type` or `id` replaces the wait.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#target | WaitCondition#target}

---

##### `timeout`<sup>Optional</sup> <a name="timeout" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.Initializer.parameter.timeout"></a>

- *Type:* typing.Union[int, float]

Seconds to wait, 1-43200 (CloudFormation's 12-hour maximum). Defaults to 300 (`PT5M`, the CreationPolicy default).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#timeout | WaitCondition#timeout}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.putTarget">put_target</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.resetSignalCount">reset_signal_count</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.resetTarget">reset_target</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.resetTimeout">reset_timeout</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_target` <a name="put_target" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.putTarget"></a>

```python
def put_target(
  id: str,
  type: str,
  min_successful_instances_percent: typing.Union[int, float] = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.putTarget.parameter.id"></a>

- *Type:* str

Instance id, or Auto Scaling group name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#id | WaitCondition#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

###### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.putTarget.parameter.type"></a>

- *Type:* str

`AWS::EC2::Instance` or `AWS::AutoScaling::AutoScalingGroup`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#type | WaitCondition#type}

---

###### `min_successful_instances_percent`<sup>Optional</sup> <a name="min_successful_instances_percent" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.putTarget.parameter.minSuccessfulInstancesPercent"></a>

- *Type:* typing.Union[int, float]

Auto Scaling groups only: `AutoScalingCreationPolicy.MinSuccessfulInstancesPercent`, 0-100, default 100. Success needs the smallest number of signals whose share of `signal_count`, rounded to a tenth of a percent, reaches it (5 instances at 50 need 3). FAILURE signals fail the wait only once success is impossible. The AWS docs do not state this, but CloudFormation did it in a comparison run (RFC 008 section 5).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#min_successful_instances_percent | WaitCondition#min_successful_instances_percent}

---

##### `reset_signal_count` <a name="reset_signal_count" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.resetSignalCount"></a>

```python
def reset_signal_count() -> None
```

##### `reset_target` <a name="reset_target" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.resetTarget"></a>

```python
def reset_target() -> None
```

##### `reset_timeout` <a name="reset_timeout" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.resetTimeout"></a>

```python
def reset_timeout() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a WaitCondition resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.isConstruct"></a>

```python
from cdktn_provider_cfncompat import wait_condition

waitCondition.WaitCondition.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.isTerraformElement"></a>

```python
from cdktn_provider_cfncompat import wait_condition

waitCondition.WaitCondition.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.isTerraformResource"></a>

```python
from cdktn_provider_cfncompat import wait_condition

waitCondition.WaitCondition.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.generateConfigForImport"></a>

```python
from cdktn_provider_cfncompat import wait_condition

waitCondition.WaitCondition.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a WaitCondition resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the WaitCondition to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing WaitCondition that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the WaitCondition to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.data">data</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.successCount">success_count</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.target">target</a></code> | <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference">WaitConditionTargetOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.uniqueIds">unique_ids</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.handleIdInput">handle_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.signalCountInput">signal_count_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.targetInput">target_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget">WaitConditionTarget</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.timeoutInput">timeout_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.handleId">handle_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.signalCount">signal_count</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.timeout">timeout</a></code> | <code>typing.Union[int, float]</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `data`<sup>Required</sup> <a name="data" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.data"></a>

```python
data: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `success_count`<sup>Required</sup> <a name="success_count" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.successCount"></a>

```python
success_count: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.target"></a>

```python
target: WaitConditionTargetOutputReference
```

- *Type:* <a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference">WaitConditionTargetOutputReference</a>

---

##### `unique_ids`<sup>Required</sup> <a name="unique_ids" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.uniqueIds"></a>

```python
unique_ids: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `handle_id_input`<sup>Optional</sup> <a name="handle_id_input" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.handleIdInput"></a>

```python
handle_id_input: str
```

- *Type:* str

---

##### `signal_count_input`<sup>Optional</sup> <a name="signal_count_input" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.signalCountInput"></a>

```python
signal_count_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `target_input`<sup>Optional</sup> <a name="target_input" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.targetInput"></a>

```python
target_input: IResolvable | WaitConditionTarget
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget">WaitConditionTarget</a>

---

##### `timeout_input`<sup>Optional</sup> <a name="timeout_input" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.timeoutInput"></a>

```python
timeout_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `handle_id`<sup>Required</sup> <a name="handle_id" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.handleId"></a>

```python
handle_id: str
```

- *Type:* str

---

##### `signal_count`<sup>Required</sup> <a name="signal_count" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.signalCount"></a>

```python
signal_count: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `timeout`<sup>Required</sup> <a name="timeout" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.timeout"></a>

```python
timeout: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cfncompat.waitCondition.WaitCondition.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### WaitConditionConfig <a name="WaitConditionConfig" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.Initializer"></a>

```python
from cdktn_provider_cfncompat import wait_condition

waitCondition.WaitConditionConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  handle_id: str,
  signal_count: typing.Union[int, float] = None,
  target: WaitConditionTarget = None,
  timeout: typing.Union[int, float] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.handleId">handle_id</a></code> | <code>str</code> | `cfncompat_wait_condition_handle.<name>.id`. The id's key records when the handle's URL expires; Create errors before waiting when that is earlier than the end of the timeout, and names both times. Changing it replaces the wait. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.signalCount">signal_count</a></code> | <code>typing.Union[int, float]</code> | CloudFormation `Count`: SUCCESS signals required, at least 1. Defaults to 1. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.target">target</a></code> | <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget">WaitConditionTarget</a></code> | The resource whose CreationPolicy this is. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.timeout">timeout</a></code> | <code>typing.Union[int, float]</code> | Seconds to wait, 1-43200 (CloudFormation's 12-hour maximum). Defaults to 300 (`PT5M`, the CreationPolicy default). |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `handle_id`<sup>Required</sup> <a name="handle_id" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.handleId"></a>

```python
handle_id: str
```

- *Type:* str

`cfncompat_wait_condition_handle.<name>.id`. The id's key records when the handle's URL expires; Create errors before waiting when that is earlier than the end of the timeout, and names both times. Changing it replaces the wait.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#handle_id | WaitCondition#handle_id}

---

##### `signal_count`<sup>Optional</sup> <a name="signal_count" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.signalCount"></a>

```python
signal_count: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

CloudFormation `Count`: SUCCESS signals required, at least 1. Defaults to 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#signal_count | WaitCondition#signal_count}

---

##### `target`<sup>Optional</sup> <a name="target" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.target"></a>

```python
target: WaitConditionTarget
```

- *Type:* <a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget">WaitConditionTarget</a>

The resource whose CreationPolicy this is.

Omit for a plain WaitCondition. Adding, removing or changing `type` or `id` replaces the wait.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#target | WaitCondition#target}

---

##### `timeout`<sup>Optional</sup> <a name="timeout" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionConfig.property.timeout"></a>

```python
timeout: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Seconds to wait, 1-43200 (CloudFormation's 12-hour maximum). Defaults to 300 (`PT5M`, the CreationPolicy default).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#timeout | WaitCondition#timeout}

---

### WaitConditionTarget <a name="WaitConditionTarget" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget.Initializer"></a>

```python
from cdktn_provider_cfncompat import wait_condition

waitCondition.WaitConditionTarget(
  id: str,
  type: str,
  min_successful_instances_percent: typing.Union[int, float] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget.property.id">id</a></code> | <code>str</code> | Instance id, or Auto Scaling group name. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget.property.type">type</a></code> | <code>str</code> | `AWS::EC2::Instance` or `AWS::AutoScaling::AutoScalingGroup`. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget.property.minSuccessfulInstancesPercent">min_successful_instances_percent</a></code> | <code>typing.Union[int, float]</code> | Auto Scaling groups only: `AutoScalingCreationPolicy.MinSuccessfulInstancesPercent`, 0-100, default 100. Success needs the smallest number of signals whose share of `signal_count`, rounded to a tenth of a percent, reaches it (5 instances at 50 need 3). FAILURE signals fail the wait only once success is impossible. The AWS docs do not state this, but CloudFormation did it in a comparison run (RFC 008 section 5). |

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget.property.id"></a>

```python
id: str
```

- *Type:* str

Instance id, or Auto Scaling group name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#id | WaitCondition#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget.property.type"></a>

```python
type: str
```

- *Type:* str

`AWS::EC2::Instance` or `AWS::AutoScaling::AutoScalingGroup`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#type | WaitCondition#type}

---

##### `min_successful_instances_percent`<sup>Optional</sup> <a name="min_successful_instances_percent" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget.property.minSuccessfulInstancesPercent"></a>

```python
min_successful_instances_percent: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Auto Scaling groups only: `AutoScalingCreationPolicy.MinSuccessfulInstancesPercent`, 0-100, default 100. Success needs the smallest number of signals whose share of `signal_count`, rounded to a tenth of a percent, reaches it (5 instances at 50 need 3). FAILURE signals fail the wait only once success is impossible. The AWS docs do not state this, but CloudFormation did it in a comparison run (RFC 008 section 5).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition#min_successful_instances_percent | WaitCondition#min_successful_instances_percent}

---

## Classes <a name="Classes" id="Classes"></a>

### WaitConditionTargetOutputReference <a name="WaitConditionTargetOutputReference" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.Initializer"></a>

```python
from cdktn_provider_cfncompat import wait_condition

waitCondition.WaitConditionTargetOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.resetMinSuccessfulInstancesPercent">reset_min_successful_instances_percent</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_min_successful_instances_percent` <a name="reset_min_successful_instances_percent" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.resetMinSuccessfulInstancesPercent"></a>

```python
def reset_min_successful_instances_percent() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.idInput">id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.minSuccessfulInstancesPercentInput">min_successful_instances_percent_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.typeInput">type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.minSuccessfulInstancesPercent">min_successful_instances_percent</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.type">type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget">WaitConditionTarget</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `id_input`<sup>Optional</sup> <a name="id_input" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.idInput"></a>

```python
id_input: str
```

- *Type:* str

---

##### `min_successful_instances_percent_input`<sup>Optional</sup> <a name="min_successful_instances_percent_input" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.minSuccessfulInstancesPercentInput"></a>

```python
min_successful_instances_percent_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `type_input`<sup>Optional</sup> <a name="type_input" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.typeInput"></a>

```python
type_input: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `min_successful_instances_percent`<sup>Required</sup> <a name="min_successful_instances_percent" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.minSuccessfulInstancesPercent"></a>

```python
min_successful_instances_percent: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.type"></a>

```python
type: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-cfncompat.waitCondition.WaitConditionTargetOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | WaitConditionTarget
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-cfncompat.waitCondition.WaitConditionTarget">WaitConditionTarget</a>

---



