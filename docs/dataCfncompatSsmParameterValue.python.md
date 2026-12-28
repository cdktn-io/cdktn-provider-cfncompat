# `dataCfncompatSsmParameterValue` Submodule <a name="`dataCfncompatSsmParameterValue` Submodule" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataCfncompatSsmParameterValue <a name="DataCfncompatSsmParameterValue" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value | cfncompat_ssm_parameter_value}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer"></a>

```python
from cdktn_provider_cfncompat import data_cfncompat_ssm_parameter_value

dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue(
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
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.name">name</a></code> | <code>str</code> | The Systems Manager parameter name (for example `/aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64`), or its full ARN. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.allowedPattern">allowed_pattern</a></code> | <code>str</code> | A regular expression the resolved value must match **in full** (the expression is anchored at both ends). |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.allowedValues">allowed_values</a></code> | <code>typing.List[str]</code> | The exact set of values the resolved value may take. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.label">label</a></code> | <code>str</code> | Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.validate">validate</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether an AWS-specific `value_type` also checks that the resolved value **exists** in this account and region -- the check CloudFormation performs when it validates a typed parameter. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.valueType">value_type</a></code> | <code>str</code> | The CloudFormation **inner type** of `AWS::SSM::Parameter::Value<...>`. It has **no default**, because unset and set are two different CloudFormation resolution paths:. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.version">version</a></code> | <code>typing.Union[int, float]</code> | Pin the read to a specific parameter version, as the `version` segment of `{{resolve:ssm:name:version}}` does -- and, verified live (T1), as a `name:version` value behind an `AWS::SSM::Parameter::Value<...>` parameter does too, including in its `Default`. Mutually exclusive with `label`. Unset means the latest version **at read time**, which Terraform repeats on every plan. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.name"></a>

- *Type:* str

The Systems Manager parameter name (for example `/aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64`), or its full ARN.

A parameter shared from another AWS account must be given as its full ARN -- which CloudFormation supports for the `AWS::SSM::Parameter::Value<...>` parameter type but not for `{{resolve:ssm:...}}` dynamic references, so this data source is a superset there. Names are case-sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#name | DataCfncompatSsmParameterValue#name}

---

##### `allowed_pattern`<sup>Optional</sup> <a name="allowed_pattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.allowedPattern"></a>

- *Type:* str

A regular expression the resolved value must match **in full** (the expression is anchored at both ends).

~> This is a **cfncompat extension, not a polyfill.** Live testing (T2) showed that `AllowedPattern` on an `AWS::SSM::Parameter::Value<...>` template `Parameter` validates the raw parameter **name** you pass in, never the resolved value: a pattern of `^hello-.*$` against a parameter whose value is `hello-v2` is *rejected*, while `^/cfncompat.*$` -- which matches the name -- is accepted. CloudFormation therefore has no custom-regex validation of resolved SSM values at all. A synthesis backend must **not** map a `CfnParameter`'s `AllowedPattern` onto this argument; there it constrains the literal name, which the backend holds at synth time and can check itself.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#allowed_pattern | DataCfncompatSsmParameterValue#allowed_pattern}

---

##### `allowed_values`<sup>Optional</sup> <a name="allowed_values" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.allowedValues"></a>

- *Type:* typing.List[str]

The exact set of values the resolved value may take.

~> A **cfncompat extension, not a polyfill**, for the same reason as `allowed_pattern`: CloudFormation's `AllowedValues` on an SSM-typed `Parameter` is checked against the parameter name, not the resolved value (T2c).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#allowed_values | DataCfncompatSsmParameterValue#allowed_values}

---

##### `label`<sup>Optional</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.label"></a>

- *Type:* str

Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`.

~> This is a **cfncompat extension, not a polyfill**: CloudFormation supports labels nowhere. A label in a dynamic reference is rejected with *"Incorrect format is used in the following SSM reference"* (T6d), and a `name:label` value behind an `AWS::SSM::Parameter::Value<...>` parameter produces an opaque `InternalFailure` (T1c). It exists here because `GetParameter` supports it; a synthesis backend translating CloudFormation input must never emit it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#label | DataCfncompatSsmParameterValue#label}

---

##### `validate`<sup>Optional</sup> <a name="validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.validate"></a>

- *Type:* bool | cdktn.IResolvable

Whether an AWS-specific `value_type` also checks that the resolved value **exists** in this account and region -- the check CloudFormation performs when it validates a typed parameter.

Defaults to `true`.

Each check costs one extra API call per plan and needs its own IAM permission (for example `ec2:DescribeImages` for `AWS::EC2::Image::Id`). `validate = false` keeps only the always-on syntactic check and makes no extra call. It has no effect when `value_type` is `String`, which has no existence check.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#validate | DataCfncompatSsmParameterValue#validate}

---

##### `value_type`<sup>Optional</sup> <a name="value_type" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.valueType"></a>

- *Type:* str

The CloudFormation **inner type** of `AWS::SSM::Parameter::Value<...>`. It has **no default**, because unset and set are two different CloudFormation resolution paths:.

* **Unset** -- dynamic-reference semantics. A `String` or a `StringList` parameter is accepted and `value` is the raw stored string, untrimmed. This is the mode a synthesis backend uses for a `{{resolve:ssm:...}}` reference.
* **Set** -- typed template-parameter semantics. The parameter's Systems Manager type must be `String`; a `StringList` fails with CloudFormation's own *"Types for SSM parameters [...] defined in CFN template and SSM are incompatible"*. This is the mode a backend uses for a `CfnParameter` whose type is `AWS::SSM::Parameter::Value<T>`, with `T` here.

`String` applies no value validation (CloudFormation does not validate a plain `String` either); it only switches on the strict type check. Every other value is one of CloudFormation's AWS-specific parameter types, checked both syntactically and -- unless `validate = false` -- for existence in this account and region, as CloudFormation checks them (T3). Valid values:

* `AWS::EC2::AvailabilityZone::Name`
* `AWS::EC2::Image::Id`
* `AWS::EC2::Instance::Id`
* `AWS::EC2::KeyPair::KeyName`
* `AWS::EC2::SecurityGroup::GroupName`
* `AWS::EC2::SecurityGroup::Id`
* `AWS::EC2::Subnet::Id`
* `AWS::EC2::VPC::Id`
* `AWS::EC2::Volume::Id`
* `AWS::Route53::HostedZone::Id`
* `String`

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#value_type | DataCfncompatSsmParameterValue#value_type}

---

##### `version`<sup>Optional</sup> <a name="version" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.version"></a>

- *Type:* typing.Union[int, float]

Pin the read to a specific parameter version, as the `version` segment of `{{resolve:ssm:name:version}}` does -- and, verified live (T1), as a `name:version` value behind an `AWS::SSM::Parameter::Value<...>` parameter does too, including in its `Default`. Mutually exclusive with `label`. Unset means the latest version **at read time**, which Terraform repeats on every plan.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#version | DataCfncompatSsmParameterValue#version}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toHclTerraform">to_hcl_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.instanceFqn">instance_fqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetAllowedPattern">reset_allowed_pattern</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetAllowedValues">reset_allowed_values</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetLabel">reset_label</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetValidate">reset_validate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetValueType">reset_value_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetVersion">reset_version</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `reset_allowed_pattern` <a name="reset_allowed_pattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetAllowedPattern"></a>

```python
def reset_allowed_pattern() -> None
```

##### `reset_allowed_values` <a name="reset_allowed_values" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetAllowedValues"></a>

```python
def reset_allowed_values() -> None
```

##### `reset_label` <a name="reset_label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetLabel"></a>

```python
def reset_label() -> None
```

##### `reset_validate` <a name="reset_validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetValidate"></a>

```python
def reset_validate() -> None
```

##### `reset_value_type` <a name="reset_value_type" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetValueType"></a>

```python
def reset_value_type() -> None
```

##### `reset_version` <a name="reset_version" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetVersion"></a>

```python
def reset_version() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isTerraformDataSource">is_terraform_data_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a DataCfncompatSsmParameterValue resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isConstruct"></a>

```python
from cdktn_provider_cfncompat import data_cfncompat_ssm_parameter_value

dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isTerraformElement"></a>

```python
from cdktn_provider_cfncompat import data_cfncompat_ssm_parameter_value

dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_data_source` <a name="is_terraform_data_source" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isTerraformDataSource"></a>

```python
from cdktn_provider_cfncompat import data_cfncompat_ssm_parameter_value

dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.is_terraform_data_source(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isTerraformDataSource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.generateConfigForImport"></a>

```python
from cdktn_provider_cfncompat import data_cfncompat_ssm_parameter_value

dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a DataCfncompatSsmParameterValue resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the DataCfncompatSsmParameterValue to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing DataCfncompatSsmParameterValue that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataCfncompatSsmParameterValue to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.arn">arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.dataType">data_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.lastModifiedDate">last_modified_date</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.resolvedVersion">resolved_version</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.type">type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedPatternInput">allowed_pattern_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedValuesInput">allowed_values_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.labelInput">label_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.validateInput">validate_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.valueTypeInput">value_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.versionInput">version_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedPattern">allowed_pattern</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedValues">allowed_values</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.label">label</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.validate">validate</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.valueType">value_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.version">version</a></code> | <code>typing.Union[int, float]</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.arn"></a>

```python
arn: str
```

- *Type:* str

---

##### `data_type`<sup>Required</sup> <a name="data_type" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.dataType"></a>

```python
data_type: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `last_modified_date`<sup>Required</sup> <a name="last_modified_date" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.lastModifiedDate"></a>

```python
last_modified_date: str
```

- *Type:* str

---

##### `resolved_version`<sup>Required</sup> <a name="resolved_version" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.resolvedVersion"></a>

```python
resolved_version: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.type"></a>

```python
type: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `allowed_pattern_input`<sup>Optional</sup> <a name="allowed_pattern_input" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedPatternInput"></a>

```python
allowed_pattern_input: str
```

- *Type:* str

---

##### `allowed_values_input`<sup>Optional</sup> <a name="allowed_values_input" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedValuesInput"></a>

```python
allowed_values_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `label_input`<sup>Optional</sup> <a name="label_input" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.labelInput"></a>

```python
label_input: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `validate_input`<sup>Optional</sup> <a name="validate_input" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.validateInput"></a>

```python
validate_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `value_type_input`<sup>Optional</sup> <a name="value_type_input" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.valueTypeInput"></a>

```python
value_type_input: str
```

- *Type:* str

---

##### `version_input`<sup>Optional</sup> <a name="version_input" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.versionInput"></a>

```python
version_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `allowed_pattern`<sup>Required</sup> <a name="allowed_pattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedPattern"></a>

```python
allowed_pattern: str
```

- *Type:* str

---

##### `allowed_values`<sup>Required</sup> <a name="allowed_values" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedValues"></a>

```python
allowed_values: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `label`<sup>Required</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.label"></a>

```python
label: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `validate`<sup>Required</sup> <a name="validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.validate"></a>

```python
validate: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `value_type`<sup>Required</sup> <a name="value_type" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.valueType"></a>

```python
value_type: str
```

- *Type:* str

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.version"></a>

```python
version: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### DataCfncompatSsmParameterValueConfig <a name="DataCfncompatSsmParameterValueConfig" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.Initializer"></a>

```python
from cdktn_provider_cfncompat import data_cfncompat_ssm_parameter_value

dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig(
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
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.name">name</a></code> | <code>str</code> | The Systems Manager parameter name (for example `/aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64`), or its full ARN. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.allowedPattern">allowed_pattern</a></code> | <code>str</code> | A regular expression the resolved value must match **in full** (the expression is anchored at both ends). |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.allowedValues">allowed_values</a></code> | <code>typing.List[str]</code> | The exact set of values the resolved value may take. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.label">label</a></code> | <code>str</code> | Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.validate">validate</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether an AWS-specific `value_type` also checks that the resolved value **exists** in this account and region -- the check CloudFormation performs when it validates a typed parameter. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.valueType">value_type</a></code> | <code>str</code> | The CloudFormation **inner type** of `AWS::SSM::Parameter::Value<...>`. It has **no default**, because unset and set are two different CloudFormation resolution paths:. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.version">version</a></code> | <code>typing.Union[int, float]</code> | Pin the read to a specific parameter version, as the `version` segment of `{{resolve:ssm:name:version}}` does -- and, verified live (T1), as a `name:version` value behind an `AWS::SSM::Parameter::Value<...>` parameter does too, including in its `Default`. Mutually exclusive with `label`. Unset means the latest version **at read time**, which Terraform repeats on every plan. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.name"></a>

```python
name: str
```

- *Type:* str

The Systems Manager parameter name (for example `/aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64`), or its full ARN.

A parameter shared from another AWS account must be given as its full ARN -- which CloudFormation supports for the `AWS::SSM::Parameter::Value<...>` parameter type but not for `{{resolve:ssm:...}}` dynamic references, so this data source is a superset there. Names are case-sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#name | DataCfncompatSsmParameterValue#name}

---

##### `allowed_pattern`<sup>Optional</sup> <a name="allowed_pattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.allowedPattern"></a>

```python
allowed_pattern: str
```

- *Type:* str

A regular expression the resolved value must match **in full** (the expression is anchored at both ends).

~> This is a **cfncompat extension, not a polyfill.** Live testing (T2) showed that `AllowedPattern` on an `AWS::SSM::Parameter::Value<...>` template `Parameter` validates the raw parameter **name** you pass in, never the resolved value: a pattern of `^hello-.*$` against a parameter whose value is `hello-v2` is *rejected*, while `^/cfncompat.*$` -- which matches the name -- is accepted. CloudFormation therefore has no custom-regex validation of resolved SSM values at all. A synthesis backend must **not** map a `CfnParameter`'s `AllowedPattern` onto this argument; there it constrains the literal name, which the backend holds at synth time and can check itself.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#allowed_pattern | DataCfncompatSsmParameterValue#allowed_pattern}

---

##### `allowed_values`<sup>Optional</sup> <a name="allowed_values" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.allowedValues"></a>

```python
allowed_values: typing.List[str]
```

- *Type:* typing.List[str]

The exact set of values the resolved value may take.

~> A **cfncompat extension, not a polyfill**, for the same reason as `allowed_pattern`: CloudFormation's `AllowedValues` on an SSM-typed `Parameter` is checked against the parameter name, not the resolved value (T2c).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#allowed_values | DataCfncompatSsmParameterValue#allowed_values}

---

##### `label`<sup>Optional</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.label"></a>

```python
label: str
```

- *Type:* str

Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`.

~> This is a **cfncompat extension, not a polyfill**: CloudFormation supports labels nowhere. A label in a dynamic reference is rejected with *"Incorrect format is used in the following SSM reference"* (T6d), and a `name:label` value behind an `AWS::SSM::Parameter::Value<...>` parameter produces an opaque `InternalFailure` (T1c). It exists here because `GetParameter` supports it; a synthesis backend translating CloudFormation input must never emit it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#label | DataCfncompatSsmParameterValue#label}

---

##### `validate`<sup>Optional</sup> <a name="validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.validate"></a>

```python
validate: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether an AWS-specific `value_type` also checks that the resolved value **exists** in this account and region -- the check CloudFormation performs when it validates a typed parameter.

Defaults to `true`.

Each check costs one extra API call per plan and needs its own IAM permission (for example `ec2:DescribeImages` for `AWS::EC2::Image::Id`). `validate = false` keeps only the always-on syntactic check and makes no extra call. It has no effect when `value_type` is `String`, which has no existence check.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#validate | DataCfncompatSsmParameterValue#validate}

---

##### `value_type`<sup>Optional</sup> <a name="value_type" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.valueType"></a>

```python
value_type: str
```

- *Type:* str

The CloudFormation **inner type** of `AWS::SSM::Parameter::Value<...>`. It has **no default**, because unset and set are two different CloudFormation resolution paths:.

* **Unset** -- dynamic-reference semantics. A `String` or a `StringList` parameter is accepted and `value` is the raw stored string, untrimmed. This is the mode a synthesis backend uses for a `{{resolve:ssm:...}}` reference.
* **Set** -- typed template-parameter semantics. The parameter's Systems Manager type must be `String`; a `StringList` fails with CloudFormation's own *"Types for SSM parameters [...] defined in CFN template and SSM are incompatible"*. This is the mode a backend uses for a `CfnParameter` whose type is `AWS::SSM::Parameter::Value<T>`, with `T` here.

`String` applies no value validation (CloudFormation does not validate a plain `String` either); it only switches on the strict type check. Every other value is one of CloudFormation's AWS-specific parameter types, checked both syntactically and -- unless `validate = false` -- for existence in this account and region, as CloudFormation checks them (T3). Valid values:

* `AWS::EC2::AvailabilityZone::Name`
* `AWS::EC2::Image::Id`
* `AWS::EC2::Instance::Id`
* `AWS::EC2::KeyPair::KeyName`
* `AWS::EC2::SecurityGroup::GroupName`
* `AWS::EC2::SecurityGroup::Id`
* `AWS::EC2::Subnet::Id`
* `AWS::EC2::VPC::Id`
* `AWS::EC2::Volume::Id`
* `AWS::Route53::HostedZone::Id`
* `String`

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#value_type | DataCfncompatSsmParameterValue#value_type}

---

##### `version`<sup>Optional</sup> <a name="version" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.version"></a>

```python
version: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Pin the read to a specific parameter version, as the `version` segment of `{{resolve:ssm:name:version}}` does -- and, verified live (T1), as a `name:version` value behind an `AWS::SSM::Parameter::Value<...>` parameter does too, including in its `Default`. Mutually exclusive with `label`. Unset means the latest version **at read time**, which Terraform repeats on every plan.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#version | DataCfncompatSsmParameterValue#version}

---



