# `dataCfncompatSecretsmanagerSecretValue` Submodule <a name="`dataCfncompatSecretsmanagerSecretValue` Submodule" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataCfncompatSecretsmanagerSecretValue <a name="DataCfncompatSecretsmanagerSecretValue" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value | cfncompat_secretsmanager_secret_value}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer"></a>

```python
from cdktn_provider_cfncompat import data_cfncompat_secretsmanager_secret_value

dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  secret_id: str,
  json_key: str = None,
  suppress_state_warning: bool | IResolvable = None,
  version_id: str = None,
  version_stage: str = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.secretId">secret_id</a></code> | <code>str</code> | The name or ARN of the secret -- the `secret-id` segment of the dynamic reference. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.jsonKey">json_key</a></code> | <code>str</code> | The key of the key/value pair inside the JSON `SecretString` whose value to return -- the `json-key` segment. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.suppressStateWarning">suppress_state_warning</a></code> | <code>bool \| cdktn.IResolvable</code> | Suppress the per-read warning that the resolved secret is stored in Terraform state. Defaults to `false`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.versionId">version_id</a></code> | <code>str</code> | The unique identifier of the secret version to read -- the `version-id` segment. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.versionStage">version_stage</a></code> | <code>str</code> | The staging label of the secret version to read -- the `version-stage` segment. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `secret_id`<sup>Required</sup> <a name="secret_id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.secretId"></a>

- *Type:* str

The name or ARN of the secret -- the `secret-id` segment of the dynamic reference.

A secret in **another AWS account** must be given as its full ARN, exactly as CloudFormation requires.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#secret_id | DataCfncompatSecretsmanagerSecretValue#secret_id}

---

##### `json_key`<sup>Optional</sup> <a name="json_key" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.jsonKey"></a>

- *Type:* str

The key of the key/value pair inside the JSON `SecretString` whose value to return -- the `json-key` segment.

Unset returns the entire `SecretString`.

The secret must then parse as a JSON **object** and contain the key; either failure is an error, as it is in CloudFormation. The key's value may be a JSON string, number or boolean (rendered as written); an object, array or `null` is an error, since there is no single string to substitute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#json_key | DataCfncompatSecretsmanagerSecretValue#json_key}

---

##### `suppress_state_warning`<sup>Optional</sup> <a name="suppress_state_warning" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.suppressStateWarning"></a>

- *Type:* bool | cdktn.IResolvable

Suppress the per-read warning that the resolved secret is stored in Terraform state. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#suppress_state_warning | DataCfncompatSecretsmanagerSecretValue#suppress_state_warning}

---

##### `version_id`<sup>Optional</sup> <a name="version_id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.versionId"></a>

- *Type:* str

The unique identifier of the secret version to read -- the `version-id` segment.

See `version_stage` for how the two interact.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#version_id | DataCfncompatSecretsmanagerSecretValue#version_id}

---

##### `version_stage`<sup>Optional</sup> <a name="version_stage" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.versionStage"></a>

- *Type:* str

The staging label of the secret version to read -- the `version-stage` segment.

When neither `version_stage` nor `version_id` is set, Secrets Manager returns the `AWSCURRENT` version, which is also CloudFormation's default.

Both `version_stage` and `version_id` may be set: `GetSecretValue` then requires that the stage actually be attached to that version and errors if it is not. That is the API's own rule and this data source passes both through unchanged. Prefer setting neither, so secret rotation works without a configuration change.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#version_stage | DataCfncompatSecretsmanagerSecretValue#version_stage}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toHclTerraform">to_hcl_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.instanceFqn">instance_fqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetJsonKey">reset_json_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetSuppressStateWarning">reset_suppress_state_warning</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetVersionId">reset_version_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetVersionStage">reset_version_stage</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `reset_json_key` <a name="reset_json_key" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetJsonKey"></a>

```python
def reset_json_key() -> None
```

##### `reset_suppress_state_warning` <a name="reset_suppress_state_warning" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetSuppressStateWarning"></a>

```python
def reset_suppress_state_warning() -> None
```

##### `reset_version_id` <a name="reset_version_id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetVersionId"></a>

```python
def reset_version_id() -> None
```

##### `reset_version_stage` <a name="reset_version_stage" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetVersionStage"></a>

```python
def reset_version_stage() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformDataSource">is_terraform_data_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a DataCfncompatSecretsmanagerSecretValue resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isConstruct"></a>

```python
from cdktn_provider_cfncompat import data_cfncompat_secretsmanager_secret_value

dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformElement"></a>

```python
from cdktn_provider_cfncompat import data_cfncompat_secretsmanager_secret_value

dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_data_source` <a name="is_terraform_data_source" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformDataSource"></a>

```python
from cdktn_provider_cfncompat import data_cfncompat_secretsmanager_secret_value

dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.is_terraform_data_source(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformDataSource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport"></a>

```python
from cdktn_provider_cfncompat import data_cfncompat_secretsmanager_secret_value

dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a DataCfncompatSecretsmanagerSecretValue resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the DataCfncompatSecretsmanagerSecretValue to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing DataCfncompatSecretsmanagerSecretValue that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataCfncompatSecretsmanagerSecretValue to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.arn">arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.createdDate">created_date</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.resolvedVersionId">resolved_version_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStages">version_stages</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.jsonKeyInput">json_key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.secretIdInput">secret_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.suppressStateWarningInput">suppress_state_warning_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionIdInput">version_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStageInput">version_stage_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.jsonKey">json_key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.secretId">secret_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.suppressStateWarning">suppress_state_warning</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionId">version_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStage">version_stage</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.arn"></a>

```python
arn: str
```

- *Type:* str

---

##### `created_date`<sup>Required</sup> <a name="created_date" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.createdDate"></a>

```python
created_date: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `resolved_version_id`<sup>Required</sup> <a name="resolved_version_id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.resolvedVersionId"></a>

```python
resolved_version_id: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `version_stages`<sup>Required</sup> <a name="version_stages" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStages"></a>

```python
version_stages: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `json_key_input`<sup>Optional</sup> <a name="json_key_input" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.jsonKeyInput"></a>

```python
json_key_input: str
```

- *Type:* str

---

##### `secret_id_input`<sup>Optional</sup> <a name="secret_id_input" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.secretIdInput"></a>

```python
secret_id_input: str
```

- *Type:* str

---

##### `suppress_state_warning_input`<sup>Optional</sup> <a name="suppress_state_warning_input" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.suppressStateWarningInput"></a>

```python
suppress_state_warning_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `version_id_input`<sup>Optional</sup> <a name="version_id_input" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionIdInput"></a>

```python
version_id_input: str
```

- *Type:* str

---

##### `version_stage_input`<sup>Optional</sup> <a name="version_stage_input" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStageInput"></a>

```python
version_stage_input: str
```

- *Type:* str

---

##### `json_key`<sup>Required</sup> <a name="json_key" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.jsonKey"></a>

```python
json_key: str
```

- *Type:* str

---

##### `secret_id`<sup>Required</sup> <a name="secret_id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.secretId"></a>

```python
secret_id: str
```

- *Type:* str

---

##### `suppress_state_warning`<sup>Required</sup> <a name="suppress_state_warning" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.suppressStateWarning"></a>

```python
suppress_state_warning: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `version_id`<sup>Required</sup> <a name="version_id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionId"></a>

```python
version_id: str
```

- *Type:* str

---

##### `version_stage`<sup>Required</sup> <a name="version_stage" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStage"></a>

```python
version_stage: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### DataCfncompatSecretsmanagerSecretValueConfig <a name="DataCfncompatSecretsmanagerSecretValueConfig" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.Initializer"></a>

```python
from cdktn_provider_cfncompat import data_cfncompat_secretsmanager_secret_value

dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  secret_id: str,
  json_key: str = None,
  suppress_state_warning: bool | IResolvable = None,
  version_id: str = None,
  version_stage: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.secretId">secret_id</a></code> | <code>str</code> | The name or ARN of the secret -- the `secret-id` segment of the dynamic reference. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.jsonKey">json_key</a></code> | <code>str</code> | The key of the key/value pair inside the JSON `SecretString` whose value to return -- the `json-key` segment. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.suppressStateWarning">suppress_state_warning</a></code> | <code>bool \| cdktn.IResolvable</code> | Suppress the per-read warning that the resolved secret is stored in Terraform state. Defaults to `false`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.versionId">version_id</a></code> | <code>str</code> | The unique identifier of the secret version to read -- the `version-id` segment. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.versionStage">version_stage</a></code> | <code>str</code> | The staging label of the secret version to read -- the `version-stage` segment. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `secret_id`<sup>Required</sup> <a name="secret_id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.secretId"></a>

```python
secret_id: str
```

- *Type:* str

The name or ARN of the secret -- the `secret-id` segment of the dynamic reference.

A secret in **another AWS account** must be given as its full ARN, exactly as CloudFormation requires.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#secret_id | DataCfncompatSecretsmanagerSecretValue#secret_id}

---

##### `json_key`<sup>Optional</sup> <a name="json_key" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.jsonKey"></a>

```python
json_key: str
```

- *Type:* str

The key of the key/value pair inside the JSON `SecretString` whose value to return -- the `json-key` segment.

Unset returns the entire `SecretString`.

The secret must then parse as a JSON **object** and contain the key; either failure is an error, as it is in CloudFormation. The key's value may be a JSON string, number or boolean (rendered as written); an object, array or `null` is an error, since there is no single string to substitute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#json_key | DataCfncompatSecretsmanagerSecretValue#json_key}

---

##### `suppress_state_warning`<sup>Optional</sup> <a name="suppress_state_warning" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.suppressStateWarning"></a>

```python
suppress_state_warning: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Suppress the per-read warning that the resolved secret is stored in Terraform state. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#suppress_state_warning | DataCfncompatSecretsmanagerSecretValue#suppress_state_warning}

---

##### `version_id`<sup>Optional</sup> <a name="version_id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.versionId"></a>

```python
version_id: str
```

- *Type:* str

The unique identifier of the secret version to read -- the `version-id` segment.

See `version_stage` for how the two interact.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#version_id | DataCfncompatSecretsmanagerSecretValue#version_id}

---

##### `version_stage`<sup>Optional</sup> <a name="version_stage" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.versionStage"></a>

```python
version_stage: str
```

- *Type:* str

The staging label of the secret version to read -- the `version-stage` segment.

When neither `version_stage` nor `version_id` is set, Secrets Manager returns the `AWSCURRENT` version, which is also CloudFormation's default.

Both `version_stage` and `version_id` may be set: `GetSecretValue` then requires that the stage actually be attached to that version and errors if it is not. That is the API's own rule and this data source passes both through unchanged. Prefer setting neither, so secret rotation works without a configuration change.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#version_stage | DataCfncompatSecretsmanagerSecretValue#version_stage}

---



