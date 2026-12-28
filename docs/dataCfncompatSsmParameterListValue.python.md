# `dataCfncompatSsmParameterListValue` Submodule <a name="`dataCfncompatSsmParameterListValue` Submodule" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataCfncompatSsmParameterListValue <a name="DataCfncompatSsmParameterListValue" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value | cfncompat_ssm_parameter_list_value}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer"></a>

```python
from cdktn_provider_cfncompat import data_cfncompat_ssm_parameter_list_value

dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  name: str,
  allowed_pattern: str = None,
  allowed_values: typing.List[str] = None,
  label: str = None,
  validate: bool | IResolvable = None,
  value_type: str = None,
  version: typing.Union[int, float] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.name">name</a></code> | <code>str</code> | The Systems Manager parameter name, or its full ARN. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.allowedPattern">allowed_pattern</a></code> | <code>str</code> | A regular expression **every element** must match in full. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.allowedValues">allowed_values</a></code> | <code>typing.List[str]</code> | The exact set of values **every element** may take. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.label">label</a></code> | <code>str</code> | Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.validate">validate</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether an AWS-specific `value_type` also checks that every element **exists** in this account and region, as CloudFormation does. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.valueType">value_type</a></code> | <code>str</code> | The CloudFormation **inner type** of `AWS::SSM::Parameter::Value<...>`, which decides how each element of the resolved list is validated. Defaults to `List<String>`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.version">version</a></code> | <code>typing.Union[int, float]</code> | Pin the read to a specific parameter version. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.name"></a>

- *Type:* str

The Systems Manager parameter name, or its full ARN.

A parameter shared from another AWS account must be given as its full ARN. Names are case-sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#name | DataCfncompatSsmParameterListValue#name}

---

##### `allowed_pattern`<sup>Optional</sup> <a name="allowed_pattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.allowedPattern"></a>

- *Type:* str

A regular expression **every element** must match in full.

~> A **cfncompat extension, not a polyfill.** CloudFormation's `AllowedPattern` on an SSM-typed `Parameter` validates the parameter **name**, not the resolved value (T2); it has no custom-regex validation of resolved SSM values at all. A synthesis backend must not map a `CfnParameter`'s constraints onto this argument.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#allowed_pattern | DataCfncompatSsmParameterListValue#allowed_pattern}

---

##### `allowed_values`<sup>Optional</sup> <a name="allowed_values" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.allowedValues"></a>

- *Type:* typing.List[str]

The exact set of values **every element** may take.

~> A **cfncompat extension, not a polyfill**, for the same reason as `allowed_pattern` (T2).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#allowed_values | DataCfncompatSsmParameterListValue#allowed_values}

---

##### `label`<sup>Optional</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.label"></a>

- *Type:* str

Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`.

~> A **cfncompat extension, not a polyfill**: CloudFormation supports Systems Manager labels nowhere -- neither in a dynamic reference (T6d) nor behind a typed parameter (T1c). A synthesis backend translating CloudFormation input must never emit it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#label | DataCfncompatSsmParameterListValue#label}

---

##### `validate`<sup>Optional</sup> <a name="validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.validate"></a>

- *Type:* bool | cdktn.IResolvable

Whether an AWS-specific `value_type` also checks that every element **exists** in this account and region, as CloudFormation does.

Defaults to `true`. The check is one batched API call for the whole list (`route53:GetHostedZone` excepted -- Route 53 has no batch read, so that one costs a call per distinct id).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#validate | DataCfncompatSsmParameterListValue#validate}

---

##### `value_type`<sup>Optional</sup> <a name="value_type" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.valueType"></a>

- *Type:* str

The CloudFormation **inner type** of `AWS::SSM::Parameter::Value<...>`, which decides how each element of the resolved list is validated. Defaults to `List<String>`.

`List<String>` and `CommaDelimitedList` apply no per-element type validation. Every `List<AWS::...>` value checks each element both syntactically and -- unless `validate = false` -- for existence, in one batched API call. CloudFormation has no `List<AWS::EC2::KeyPair::KeyName>`, so neither does this data source. Valid values:

* `CommaDelimitedList`
* `List<AWS::EC2::AvailabilityZone::Name>`
* `List<AWS::EC2::Image::Id>`
* `List<AWS::EC2::Instance::Id>`
* `List<AWS::EC2::SecurityGroup::GroupName>`
* `List<AWS::EC2::SecurityGroup::Id>`
* `List<AWS::EC2::Subnet::Id>`
* `List<AWS::EC2::VPC::Id>`
* `List<AWS::EC2::Volume::Id>`
* `List<AWS::Route53::HostedZone::Id>`
* `List<String>`

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#value_type | DataCfncompatSsmParameterListValue#value_type}

---

##### `version`<sup>Optional</sup> <a name="version" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.version"></a>

- *Type:* typing.Union[int, float]

Pin the read to a specific parameter version.

Mutually exclusive with `label`. Unset means the latest version at read time.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#version | DataCfncompatSsmParameterListValue#version}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toHclTerraform">to_hcl_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.instanceFqn">instance_fqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetAllowedPattern">reset_allowed_pattern</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetAllowedValues">reset_allowed_values</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetLabel">reset_label</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetValidate">reset_validate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetValueType">reset_value_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetVersion">reset_version</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `reset_allowed_pattern` <a name="reset_allowed_pattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetAllowedPattern"></a>

```python
def reset_allowed_pattern() -> None
```

##### `reset_allowed_values` <a name="reset_allowed_values" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetAllowedValues"></a>

```python
def reset_allowed_values() -> None
```

##### `reset_label` <a name="reset_label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetLabel"></a>

```python
def reset_label() -> None
```

##### `reset_validate` <a name="reset_validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetValidate"></a>

```python
def reset_validate() -> None
```

##### `reset_value_type` <a name="reset_value_type" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetValueType"></a>

```python
def reset_value_type() -> None
```

##### `reset_version` <a name="reset_version" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetVersion"></a>

```python
def reset_version() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformDataSource">is_terraform_data_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a DataCfncompatSsmParameterListValue resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isConstruct"></a>

```python
from cdktn_provider_cfncompat import data_cfncompat_ssm_parameter_list_value

dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformElement"></a>

```python
from cdktn_provider_cfncompat import data_cfncompat_ssm_parameter_list_value

dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_data_source` <a name="is_terraform_data_source" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformDataSource"></a>

```python
from cdktn_provider_cfncompat import data_cfncompat_ssm_parameter_list_value

dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.is_terraform_data_source(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformDataSource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport"></a>

```python
from cdktn_provider_cfncompat import data_cfncompat_ssm_parameter_list_value

dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a DataCfncompatSsmParameterListValue resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the DataCfncompatSsmParameterListValue to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing DataCfncompatSsmParameterListValue that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataCfncompatSsmParameterListValue to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.arn">arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.lastModifiedDate">last_modified_date</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.rawValue">raw_value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.resolvedVersion">resolved_version</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.type">type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.values">values</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedPatternInput">allowed_pattern_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedValuesInput">allowed_values_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.labelInput">label_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.validateInput">validate_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.valueTypeInput">value_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.versionInput">version_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedPattern">allowed_pattern</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedValues">allowed_values</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.label">label</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.validate">validate</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.valueType">value_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.version">version</a></code> | <code>typing.Union[int, float]</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.arn"></a>

```python
arn: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `last_modified_date`<sup>Required</sup> <a name="last_modified_date" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.lastModifiedDate"></a>

```python
last_modified_date: str
```

- *Type:* str

---

##### `raw_value`<sup>Required</sup> <a name="raw_value" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.rawValue"></a>

```python
raw_value: str
```

- *Type:* str

---

##### `resolved_version`<sup>Required</sup> <a name="resolved_version" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.resolvedVersion"></a>

```python
resolved_version: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.type"></a>

```python
type: str
```

- *Type:* str

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.values"></a>

```python
values: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `allowed_pattern_input`<sup>Optional</sup> <a name="allowed_pattern_input" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedPatternInput"></a>

```python
allowed_pattern_input: str
```

- *Type:* str

---

##### `allowed_values_input`<sup>Optional</sup> <a name="allowed_values_input" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedValuesInput"></a>

```python
allowed_values_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `label_input`<sup>Optional</sup> <a name="label_input" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.labelInput"></a>

```python
label_input: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `validate_input`<sup>Optional</sup> <a name="validate_input" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.validateInput"></a>

```python
validate_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `value_type_input`<sup>Optional</sup> <a name="value_type_input" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.valueTypeInput"></a>

```python
value_type_input: str
```

- *Type:* str

---

##### `version_input`<sup>Optional</sup> <a name="version_input" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.versionInput"></a>

```python
version_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `allowed_pattern`<sup>Required</sup> <a name="allowed_pattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedPattern"></a>

```python
allowed_pattern: str
```

- *Type:* str

---

##### `allowed_values`<sup>Required</sup> <a name="allowed_values" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedValues"></a>

```python
allowed_values: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `label`<sup>Required</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.label"></a>

```python
label: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `validate`<sup>Required</sup> <a name="validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.validate"></a>

```python
validate: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `value_type`<sup>Required</sup> <a name="value_type" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.valueType"></a>

```python
value_type: str
```

- *Type:* str

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.version"></a>

```python
version: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### DataCfncompatSsmParameterListValueConfig <a name="DataCfncompatSsmParameterListValueConfig" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.Initializer"></a>

```python
from cdktn_provider_cfncompat import data_cfncompat_ssm_parameter_list_value

dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  name: str,
  allowed_pattern: str = None,
  allowed_values: typing.List[str] = None,
  label: str = None,
  validate: bool | IResolvable = None,
  value_type: str = None,
  version: typing.Union[int, float] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.name">name</a></code> | <code>str</code> | The Systems Manager parameter name, or its full ARN. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.allowedPattern">allowed_pattern</a></code> | <code>str</code> | A regular expression **every element** must match in full. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.allowedValues">allowed_values</a></code> | <code>typing.List[str]</code> | The exact set of values **every element** may take. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.label">label</a></code> | <code>str</code> | Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.validate">validate</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether an AWS-specific `value_type` also checks that every element **exists** in this account and region, as CloudFormation does. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.valueType">value_type</a></code> | <code>str</code> | The CloudFormation **inner type** of `AWS::SSM::Parameter::Value<...>`, which decides how each element of the resolved list is validated. Defaults to `List<String>`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.version">version</a></code> | <code>typing.Union[int, float]</code> | Pin the read to a specific parameter version. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.name"></a>

```python
name: str
```

- *Type:* str

The Systems Manager parameter name, or its full ARN.

A parameter shared from another AWS account must be given as its full ARN. Names are case-sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#name | DataCfncompatSsmParameterListValue#name}

---

##### `allowed_pattern`<sup>Optional</sup> <a name="allowed_pattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.allowedPattern"></a>

```python
allowed_pattern: str
```

- *Type:* str

A regular expression **every element** must match in full.

~> A **cfncompat extension, not a polyfill.** CloudFormation's `AllowedPattern` on an SSM-typed `Parameter` validates the parameter **name**, not the resolved value (T2); it has no custom-regex validation of resolved SSM values at all. A synthesis backend must not map a `CfnParameter`'s constraints onto this argument.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#allowed_pattern | DataCfncompatSsmParameterListValue#allowed_pattern}

---

##### `allowed_values`<sup>Optional</sup> <a name="allowed_values" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.allowedValues"></a>

```python
allowed_values: typing.List[str]
```

- *Type:* typing.List[str]

The exact set of values **every element** may take.

~> A **cfncompat extension, not a polyfill**, for the same reason as `allowed_pattern` (T2).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#allowed_values | DataCfncompatSsmParameterListValue#allowed_values}

---

##### `label`<sup>Optional</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.label"></a>

```python
label: str
```

- *Type:* str

Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`.

~> A **cfncompat extension, not a polyfill**: CloudFormation supports Systems Manager labels nowhere -- neither in a dynamic reference (T6d) nor behind a typed parameter (T1c). A synthesis backend translating CloudFormation input must never emit it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#label | DataCfncompatSsmParameterListValue#label}

---

##### `validate`<sup>Optional</sup> <a name="validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.validate"></a>

```python
validate: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether an AWS-specific `value_type` also checks that every element **exists** in this account and region, as CloudFormation does.

Defaults to `true`. The check is one batched API call for the whole list (`route53:GetHostedZone` excepted -- Route 53 has no batch read, so that one costs a call per distinct id).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#validate | DataCfncompatSsmParameterListValue#validate}

---

##### `value_type`<sup>Optional</sup> <a name="value_type" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.valueType"></a>

```python
value_type: str
```

- *Type:* str

The CloudFormation **inner type** of `AWS::SSM::Parameter::Value<...>`, which decides how each element of the resolved list is validated. Defaults to `List<String>`.

`List<String>` and `CommaDelimitedList` apply no per-element type validation. Every `List<AWS::...>` value checks each element both syntactically and -- unless `validate = false` -- for existence, in one batched API call. CloudFormation has no `List<AWS::EC2::KeyPair::KeyName>`, so neither does this data source. Valid values:

* `CommaDelimitedList`
* `List<AWS::EC2::AvailabilityZone::Name>`
* `List<AWS::EC2::Image::Id>`
* `List<AWS::EC2::Instance::Id>`
* `List<AWS::EC2::SecurityGroup::GroupName>`
* `List<AWS::EC2::SecurityGroup::Id>`
* `List<AWS::EC2::Subnet::Id>`
* `List<AWS::EC2::VPC::Id>`
* `List<AWS::EC2::Volume::Id>`
* `List<AWS::Route53::HostedZone::Id>`
* `List<String>`

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#value_type | DataCfncompatSsmParameterListValue#value_type}

---

##### `version`<sup>Optional</sup> <a name="version" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.version"></a>

```python
version: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Pin the read to a specific parameter version.

Mutually exclusive with `label`. Unset means the latest version at read time.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#version | DataCfncompatSsmParameterListValue#version}

---



