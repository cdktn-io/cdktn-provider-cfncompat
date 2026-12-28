# `waitConditionHandle` Submodule <a name="`waitConditionHandle` Submodule" id="@cdktn/provider-cfncompat.waitConditionHandle"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### WaitConditionHandle <a name="WaitConditionHandle" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle | cfncompat_wait_condition_handle}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer"></a>

```python
from cdktn_provider_cfncompat import wait_condition_handle

waitConditionHandle.WaitConditionHandle(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  bucket: str = None,
  expires_in: typing.Union[int, float] = None,
  generation: str = None,
  key_prefix: str = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.bucket">bucket</a></code> | <code>str</code> | Versioned S3 bucket for the signals. Defaults to the provider's `signal_bucket`. Changing it replaces the handle. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.expiresIn">expires_in</a></code> | <code>typing.Union[int, float]</code> | Requested URL lifetime in seconds, 1-604800 (7 days, the SigV4 maximum, and the default). Changing it replaces the handle. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.generation">generation</a></code> | <code>str</code> | Any string; |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.keyPrefix">key_prefix</a></code> | <code>str</code> | Prefix for the key, which is `<key_prefix>cfncompat/signals/<uuid>/until-<expires_at>` (`expires_at` as `20060102T150405Z`). Changing it replaces the handle. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `bucket`<sup>Optional</sup> <a name="bucket" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.bucket"></a>

- *Type:* str

Versioned S3 bucket for the signals. Defaults to the provider's `signal_bucket`. Changing it replaces the handle.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle#bucket | WaitConditionHandle#bucket}

---

##### `expires_in`<sup>Optional</sup> <a name="expires_in" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.expiresIn"></a>

- *Type:* typing.Union[int, float]

Requested URL lifetime in seconds, 1-604800 (7 days, the SigV4 maximum, and the default). Changing it replaces the handle.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle#expires_in | WaitConditionHandle#expires_in}

---

##### `generation`<sup>Optional</sup> <a name="generation" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.generation"></a>

- *Type:* str

Any string;

a change replaces the handle and so mints a new URL. Set it to a hash of the target's create-only properties so that a target replacement also renews its handle.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle#generation | WaitConditionHandle#generation}

---

##### `key_prefix`<sup>Optional</sup> <a name="key_prefix" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.keyPrefix"></a>

- *Type:* str

Prefix for the key, which is `<key_prefix>cfncompat/signals/<uuid>/until-<expires_at>` (`expires_at` as `20060102T150405Z`). Changing it replaces the handle.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle#key_prefix | WaitConditionHandle#key_prefix}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.resetBucket">reset_bucket</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.resetExpiresIn">reset_expires_in</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.resetGeneration">reset_generation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.resetKeyPrefix">reset_key_prefix</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `reset_bucket` <a name="reset_bucket" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.resetBucket"></a>

```python
def reset_bucket() -> None
```

##### `reset_expires_in` <a name="reset_expires_in" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.resetExpiresIn"></a>

```python
def reset_expires_in() -> None
```

##### `reset_generation` <a name="reset_generation" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.resetGeneration"></a>

```python
def reset_generation() -> None
```

##### `reset_key_prefix` <a name="reset_key_prefix" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.resetKeyPrefix"></a>

```python
def reset_key_prefix() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a WaitConditionHandle resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.isConstruct"></a>

```python
from cdktn_provider_cfncompat import wait_condition_handle

waitConditionHandle.WaitConditionHandle.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.isTerraformElement"></a>

```python
from cdktn_provider_cfncompat import wait_condition_handle

waitConditionHandle.WaitConditionHandle.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.isTerraformResource"></a>

```python
from cdktn_provider_cfncompat import wait_condition_handle

waitConditionHandle.WaitConditionHandle.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.generateConfigForImport"></a>

```python
from cdktn_provider_cfncompat import wait_condition_handle

waitConditionHandle.WaitConditionHandle.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a WaitConditionHandle resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the WaitConditionHandle to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing WaitConditionHandle that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the WaitConditionHandle to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.expiresAt">expires_at</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.url">url</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.bucketInput">bucket_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.expiresInInput">expires_in_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.generationInput">generation_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.keyPrefixInput">key_prefix_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.bucket">bucket</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.expiresIn">expires_in</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.generation">generation</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.keyPrefix">key_prefix</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `expires_at`<sup>Required</sup> <a name="expires_at" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.expiresAt"></a>

```python
expires_at: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `url`<sup>Required</sup> <a name="url" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.url"></a>

```python
url: str
```

- *Type:* str

---

##### `bucket_input`<sup>Optional</sup> <a name="bucket_input" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.bucketInput"></a>

```python
bucket_input: str
```

- *Type:* str

---

##### `expires_in_input`<sup>Optional</sup> <a name="expires_in_input" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.expiresInInput"></a>

```python
expires_in_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `generation_input`<sup>Optional</sup> <a name="generation_input" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.generationInput"></a>

```python
generation_input: str
```

- *Type:* str

---

##### `key_prefix_input`<sup>Optional</sup> <a name="key_prefix_input" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.keyPrefixInput"></a>

```python
key_prefix_input: str
```

- *Type:* str

---

##### `bucket`<sup>Required</sup> <a name="bucket" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.bucket"></a>

```python
bucket: str
```

- *Type:* str

---

##### `expires_in`<sup>Required</sup> <a name="expires_in" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.expiresIn"></a>

```python
expires_in: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `generation`<sup>Required</sup> <a name="generation" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.generation"></a>

```python
generation: str
```

- *Type:* str

---

##### `key_prefix`<sup>Required</sup> <a name="key_prefix" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.keyPrefix"></a>

```python
key_prefix: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### WaitConditionHandleConfig <a name="WaitConditionHandleConfig" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.Initializer"></a>

```python
from cdktn_provider_cfncompat import wait_condition_handle

waitConditionHandle.WaitConditionHandleConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  bucket: str = None,
  expires_in: typing.Union[int, float] = None,
  generation: str = None,
  key_prefix: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.bucket">bucket</a></code> | <code>str</code> | Versioned S3 bucket for the signals. Defaults to the provider's `signal_bucket`. Changing it replaces the handle. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.expiresIn">expires_in</a></code> | <code>typing.Union[int, float]</code> | Requested URL lifetime in seconds, 1-604800 (7 days, the SigV4 maximum, and the default). Changing it replaces the handle. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.generation">generation</a></code> | <code>str</code> | Any string; |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.keyPrefix">key_prefix</a></code> | <code>str</code> | Prefix for the key, which is `<key_prefix>cfncompat/signals/<uuid>/until-<expires_at>` (`expires_at` as `20060102T150405Z`). Changing it replaces the handle. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `bucket`<sup>Optional</sup> <a name="bucket" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.bucket"></a>

```python
bucket: str
```

- *Type:* str

Versioned S3 bucket for the signals. Defaults to the provider's `signal_bucket`. Changing it replaces the handle.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle#bucket | WaitConditionHandle#bucket}

---

##### `expires_in`<sup>Optional</sup> <a name="expires_in" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.expiresIn"></a>

```python
expires_in: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Requested URL lifetime in seconds, 1-604800 (7 days, the SigV4 maximum, and the default). Changing it replaces the handle.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle#expires_in | WaitConditionHandle#expires_in}

---

##### `generation`<sup>Optional</sup> <a name="generation" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.generation"></a>

```python
generation: str
```

- *Type:* str

Any string;

a change replaces the handle and so mints a new URL. Set it to a hash of the target's create-only properties so that a target replacement also renews its handle.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle#generation | WaitConditionHandle#generation}

---

##### `key_prefix`<sup>Optional</sup> <a name="key_prefix" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.keyPrefix"></a>

```python
key_prefix: str
```

- *Type:* str

Prefix for the key, which is `<key_prefix>cfncompat/signals/<uuid>/until-<expires_at>` (`expires_at` as `20060102T150405Z`). Changing it replaces the handle.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle#key_prefix | WaitConditionHandle#key_prefix}

---



