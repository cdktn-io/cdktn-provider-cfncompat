# `dataCfncompatSsmParameterValue` Submodule <a name="`dataCfncompatSsmParameterValue` Submodule" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataCfncompatSsmParameterValue <a name="DataCfncompatSsmParameterValue" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value | cfncompat_ssm_parameter_value}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_ssm_parameter_value.DataCfncompatSsmParameterValue;

DataCfncompatSsmParameterValue.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .name(java.lang.String)
//  .allowedPattern(java.lang.String)
//  .allowedValues(java.util.List<java.lang.String>)
//  .label(java.lang.String)
//  .validate(java.lang.Boolean|IResolvable)
//  .valueType(java.lang.String)
//  .version(java.lang.Number)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | The Systems Manager parameter name (for example `/aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64`), or its full ARN. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.allowedPattern">allowedPattern</a></code> | <code>java.lang.String</code> | A regular expression the resolved value must match **in full** (the expression is anchored at both ends). |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.allowedValues">allowedValues</a></code> | <code>java.util.List<java.lang.String></code> | The exact set of values the resolved value may take. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.label">label</a></code> | <code>java.lang.String</code> | Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.validate">validate</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether an AWS-specific `value_type` also checks that the resolved value **exists** in this account and region -- the check CloudFormation performs when it validates a typed parameter. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.valueType">valueType</a></code> | <code>java.lang.String</code> | The CloudFormation **inner type** of `AWS::SSM::Parameter::Value<...>`. It has **no default**, because unset and set are two different CloudFormation resolution paths:. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.version">version</a></code> | <code>java.lang.Number</code> | Pin the read to a specific parameter version, as the `version` segment of `{{resolve:ssm:name:version}}` does -- and, verified live (T1), as a `name:version` value behind an `AWS::SSM::Parameter::Value<...>` parameter does too, including in its `Default`. Mutually exclusive with `label`. Unset means the latest version **at read time**, which Terraform repeats on every plan. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.name"></a>

- *Type:* java.lang.String

The Systems Manager parameter name (for example `/aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64`), or its full ARN.

A parameter shared from another AWS account must be given as its full ARN -- which CloudFormation supports for the `AWS::SSM::Parameter::Value<...>` parameter type but not for `{{resolve:ssm:...}}` dynamic references, so this data source is a superset there. Names are case-sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#name | DataCfncompatSsmParameterValue#name}

---

##### `allowedPattern`<sup>Optional</sup> <a name="allowedPattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.allowedPattern"></a>

- *Type:* java.lang.String

A regular expression the resolved value must match **in full** (the expression is anchored at both ends).

~> This is a **cfncompat extension, not a polyfill.** Live testing (T2) showed that `AllowedPattern` on an `AWS::SSM::Parameter::Value<...>` template `Parameter` validates the raw parameter **name** you pass in, never the resolved value: a pattern of `^hello-.*$` against a parameter whose value is `hello-v2` is *rejected*, while `^/cfncompat.*$` -- which matches the name -- is accepted. CloudFormation therefore has no custom-regex validation of resolved SSM values at all. A synthesis backend must **not** map a `CfnParameter`'s `AllowedPattern` onto this argument; there it constrains the literal name, which the backend holds at synth time and can check itself.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#allowed_pattern | DataCfncompatSsmParameterValue#allowed_pattern}

---

##### `allowedValues`<sup>Optional</sup> <a name="allowedValues" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.allowedValues"></a>

- *Type:* java.util.List<java.lang.String>

The exact set of values the resolved value may take.

~> A **cfncompat extension, not a polyfill**, for the same reason as `allowed_pattern`: CloudFormation's `AllowedValues` on an SSM-typed `Parameter` is checked against the parameter name, not the resolved value (T2c).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#allowed_values | DataCfncompatSsmParameterValue#allowed_values}

---

##### `label`<sup>Optional</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.label"></a>

- *Type:* java.lang.String

Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`.

~> This is a **cfncompat extension, not a polyfill**: CloudFormation supports labels nowhere. A label in a dynamic reference is rejected with *"Incorrect format is used in the following SSM reference"* (T6d), and a `name:label` value behind an `AWS::SSM::Parameter::Value<...>` parameter produces an opaque `InternalFailure` (T1c). It exists here because `GetParameter` supports it; a synthesis backend translating CloudFormation input must never emit it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#label | DataCfncompatSsmParameterValue#label}

---

##### `validate`<sup>Optional</sup> <a name="validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.validate"></a>

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether an AWS-specific `value_type` also checks that the resolved value **exists** in this account and region -- the check CloudFormation performs when it validates a typed parameter.

Defaults to `true`.

Each check costs one extra API call per plan and needs its own IAM permission (for example `ec2:DescribeImages` for `AWS::EC2::Image::Id`). `validate = false` keeps only the always-on syntactic check and makes no extra call. It has no effect when `value_type` is `String`, which has no existence check.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#validate | DataCfncompatSsmParameterValue#validate}

---

##### `valueType`<sup>Optional</sup> <a name="valueType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.valueType"></a>

- *Type:* java.lang.String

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

- *Type:* java.lang.Number

Pin the read to a specific parameter version, as the `version` segment of `{{resolve:ssm:name:version}}` does -- and, verified live (T1), as a `name:version` value behind an `AWS::SSM::Parameter::Value<...>` parameter does too, including in its `Default`. Mutually exclusive with `label`. Unset means the latest version **at read time**, which Terraform repeats on every plan.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#version | DataCfncompatSsmParameterValue#version}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetAllowedPattern">resetAllowedPattern</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetAllowedValues">resetAllowedValues</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetLabel">resetLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetValidate">resetValidate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetValueType">resetValueType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetVersion">resetVersion</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `resetAllowedPattern` <a name="resetAllowedPattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetAllowedPattern"></a>

```java
public void resetAllowedPattern()
```

##### `resetAllowedValues` <a name="resetAllowedValues" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetAllowedValues"></a>

```java
public void resetAllowedValues()
```

##### `resetLabel` <a name="resetLabel" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetLabel"></a>

```java
public void resetLabel()
```

##### `resetValidate` <a name="resetValidate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetValidate"></a>

```java
public void resetValidate()
```

##### `resetValueType` <a name="resetValueType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetValueType"></a>

```java
public void resetValueType()
```

##### `resetVersion` <a name="resetVersion" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetVersion"></a>

```java
public void resetVersion()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataCfncompatSsmParameterValue resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isConstruct"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_ssm_parameter_value.DataCfncompatSsmParameterValue;

DataCfncompatSsmParameterValue.isConstruct(java.lang.Object x)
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

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isTerraformElement"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_ssm_parameter_value.DataCfncompatSsmParameterValue;

DataCfncompatSsmParameterValue.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isTerraformDataSource"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_ssm_parameter_value.DataCfncompatSsmParameterValue;

DataCfncompatSsmParameterValue.isTerraformDataSource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isTerraformDataSource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.generateConfigForImport"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_ssm_parameter_value.DataCfncompatSsmParameterValue;

DataCfncompatSsmParameterValue.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),DataCfncompatSsmParameterValue.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a DataCfncompatSsmParameterValue resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the DataCfncompatSsmParameterValue to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing DataCfncompatSsmParameterValue that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the DataCfncompatSsmParameterValue to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.arn">arn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.dataType">dataType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.lastModifiedDate">lastModifiedDate</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.resolvedVersion">resolvedVersion</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.type">type</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedPatternInput">allowedPatternInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedValuesInput">allowedValuesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.labelInput">labelInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.validateInput">validateInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.valueTypeInput">valueTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.versionInput">versionInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedPattern">allowedPattern</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedValues">allowedValues</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.label">label</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.validate">validate</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.valueType">valueType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.version">version</a></code> | <code>java.lang.Number</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.arn"></a>

```java
public java.lang.String getArn();
```

- *Type:* java.lang.String

---

##### `dataType`<sup>Required</sup> <a name="dataType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.dataType"></a>

```java
public java.lang.String getDataType();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `lastModifiedDate`<sup>Required</sup> <a name="lastModifiedDate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.lastModifiedDate"></a>

```java
public java.lang.String getLastModifiedDate();
```

- *Type:* java.lang.String

---

##### `resolvedVersion`<sup>Required</sup> <a name="resolvedVersion" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.resolvedVersion"></a>

```java
public java.lang.Number getResolvedVersion();
```

- *Type:* java.lang.Number

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `allowedPatternInput`<sup>Optional</sup> <a name="allowedPatternInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedPatternInput"></a>

```java
public java.lang.String getAllowedPatternInput();
```

- *Type:* java.lang.String

---

##### `allowedValuesInput`<sup>Optional</sup> <a name="allowedValuesInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedValuesInput"></a>

```java
public java.util.List<java.lang.String> getAllowedValuesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `labelInput`<sup>Optional</sup> <a name="labelInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.labelInput"></a>

```java
public java.lang.String getLabelInput();
```

- *Type:* java.lang.String

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `validateInput`<sup>Optional</sup> <a name="validateInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.validateInput"></a>

```java
public java.lang.Boolean|IResolvable getValidateInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `valueTypeInput`<sup>Optional</sup> <a name="valueTypeInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.valueTypeInput"></a>

```java
public java.lang.String getValueTypeInput();
```

- *Type:* java.lang.String

---

##### `versionInput`<sup>Optional</sup> <a name="versionInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.versionInput"></a>

```java
public java.lang.Number getVersionInput();
```

- *Type:* java.lang.Number

---

##### `allowedPattern`<sup>Required</sup> <a name="allowedPattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedPattern"></a>

```java
public java.lang.String getAllowedPattern();
```

- *Type:* java.lang.String

---

##### `allowedValues`<sup>Required</sup> <a name="allowedValues" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedValues"></a>

```java
public java.util.List<java.lang.String> getAllowedValues();
```

- *Type:* java.util.List<java.lang.String>

---

##### `label`<sup>Required</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `validate`<sup>Required</sup> <a name="validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.validate"></a>

```java
public java.lang.Boolean|IResolvable getValidate();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `valueType`<sup>Required</sup> <a name="valueType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.valueType"></a>

```java
public java.lang.String getValueType();
```

- *Type:* java.lang.String

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.version"></a>

```java
public java.lang.Number getVersion();
```

- *Type:* java.lang.Number

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### DataCfncompatSsmParameterValueConfig <a name="DataCfncompatSsmParameterValueConfig" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_ssm_parameter_value.DataCfncompatSsmParameterValueConfig;

DataCfncompatSsmParameterValueConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .name(java.lang.String)
//  .allowedPattern(java.lang.String)
//  .allowedValues(java.util.List<java.lang.String>)
//  .label(java.lang.String)
//  .validate(java.lang.Boolean|IResolvable)
//  .valueType(java.lang.String)
//  .version(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.name">name</a></code> | <code>java.lang.String</code> | The Systems Manager parameter name (for example `/aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64`), or its full ARN. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.allowedPattern">allowedPattern</a></code> | <code>java.lang.String</code> | A regular expression the resolved value must match **in full** (the expression is anchored at both ends). |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.allowedValues">allowedValues</a></code> | <code>java.util.List<java.lang.String></code> | The exact set of values the resolved value may take. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.label">label</a></code> | <code>java.lang.String</code> | Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.validate">validate</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether an AWS-specific `value_type` also checks that the resolved value **exists** in this account and region -- the check CloudFormation performs when it validates a typed parameter. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.valueType">valueType</a></code> | <code>java.lang.String</code> | The CloudFormation **inner type** of `AWS::SSM::Parameter::Value<...>`. It has **no default**, because unset and set are two different CloudFormation resolution paths:. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.version">version</a></code> | <code>java.lang.Number</code> | Pin the read to a specific parameter version, as the `version` segment of `{{resolve:ssm:name:version}}` does -- and, verified live (T1), as a `name:version` value behind an `AWS::SSM::Parameter::Value<...>` parameter does too, including in its `Default`. Mutually exclusive with `label`. Unset means the latest version **at read time**, which Terraform repeats on every plan. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

The Systems Manager parameter name (for example `/aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64`), or its full ARN.

A parameter shared from another AWS account must be given as its full ARN -- which CloudFormation supports for the `AWS::SSM::Parameter::Value<...>` parameter type but not for `{{resolve:ssm:...}}` dynamic references, so this data source is a superset there. Names are case-sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#name | DataCfncompatSsmParameterValue#name}

---

##### `allowedPattern`<sup>Optional</sup> <a name="allowedPattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.allowedPattern"></a>

```java
public java.lang.String getAllowedPattern();
```

- *Type:* java.lang.String

A regular expression the resolved value must match **in full** (the expression is anchored at both ends).

~> This is a **cfncompat extension, not a polyfill.** Live testing (T2) showed that `AllowedPattern` on an `AWS::SSM::Parameter::Value<...>` template `Parameter` validates the raw parameter **name** you pass in, never the resolved value: a pattern of `^hello-.*$` against a parameter whose value is `hello-v2` is *rejected*, while `^/cfncompat.*$` -- which matches the name -- is accepted. CloudFormation therefore has no custom-regex validation of resolved SSM values at all. A synthesis backend must **not** map a `CfnParameter`'s `AllowedPattern` onto this argument; there it constrains the literal name, which the backend holds at synth time and can check itself.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#allowed_pattern | DataCfncompatSsmParameterValue#allowed_pattern}

---

##### `allowedValues`<sup>Optional</sup> <a name="allowedValues" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.allowedValues"></a>

```java
public java.util.List<java.lang.String> getAllowedValues();
```

- *Type:* java.util.List<java.lang.String>

The exact set of values the resolved value may take.

~> A **cfncompat extension, not a polyfill**, for the same reason as `allowed_pattern`: CloudFormation's `AllowedValues` on an SSM-typed `Parameter` is checked against the parameter name, not the resolved value (T2c).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#allowed_values | DataCfncompatSsmParameterValue#allowed_values}

---

##### `label`<sup>Optional</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`.

~> This is a **cfncompat extension, not a polyfill**: CloudFormation supports labels nowhere. A label in a dynamic reference is rejected with *"Incorrect format is used in the following SSM reference"* (T6d), and a `name:label` value behind an `AWS::SSM::Parameter::Value<...>` parameter produces an opaque `InternalFailure` (T1c). It exists here because `GetParameter` supports it; a synthesis backend translating CloudFormation input must never emit it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#label | DataCfncompatSsmParameterValue#label}

---

##### `validate`<sup>Optional</sup> <a name="validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.validate"></a>

```java
public java.lang.Boolean|IResolvable getValidate();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether an AWS-specific `value_type` also checks that the resolved value **exists** in this account and region -- the check CloudFormation performs when it validates a typed parameter.

Defaults to `true`.

Each check costs one extra API call per plan and needs its own IAM permission (for example `ec2:DescribeImages` for `AWS::EC2::Image::Id`). `validate = false` keeps only the always-on syntactic check and makes no extra call. It has no effect when `value_type` is `String`, which has no existence check.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#validate | DataCfncompatSsmParameterValue#validate}

---

##### `valueType`<sup>Optional</sup> <a name="valueType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.valueType"></a>

```java
public java.lang.String getValueType();
```

- *Type:* java.lang.String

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

```java
public java.lang.Number getVersion();
```

- *Type:* java.lang.Number

Pin the read to a specific parameter version, as the `version` segment of `{{resolve:ssm:name:version}}` does -- and, verified live (T1), as a `name:version` value behind an `AWS::SSM::Parameter::Value<...>` parameter does too, including in its `Default`. Mutually exclusive with `label`. Unset means the latest version **at read time**, which Terraform repeats on every plan.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#version | DataCfncompatSsmParameterValue#version}

---



