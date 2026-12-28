# `dataCfncompatSsmParameterListValue` Submodule <a name="`dataCfncompatSsmParameterListValue` Submodule" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataCfncompatSsmParameterListValue <a name="DataCfncompatSsmParameterListValue" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value | cfncompat_ssm_parameter_list_value}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_ssm_parameter_list_value.DataCfncompatSsmParameterListValue;

DataCfncompatSsmParameterListValue.Builder.create(Construct scope, java.lang.String id)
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
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | The Systems Manager parameter name, or its full ARN. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.allowedPattern">allowedPattern</a></code> | <code>java.lang.String</code> | A regular expression **every element** must match in full. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.allowedValues">allowedValues</a></code> | <code>java.util.List<java.lang.String></code> | The exact set of values **every element** may take. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.label">label</a></code> | <code>java.lang.String</code> | Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.validate">validate</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether an AWS-specific `value_type` also checks that every element **exists** in this account and region, as CloudFormation does. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.valueType">valueType</a></code> | <code>java.lang.String</code> | The CloudFormation **inner type** of `AWS::SSM::Parameter::Value<...>`, which decides how each element of the resolved list is validated. Defaults to `List<String>`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.version">version</a></code> | <code>java.lang.Number</code> | Pin the read to a specific parameter version. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.name"></a>

- *Type:* java.lang.String

The Systems Manager parameter name, or its full ARN.

A parameter shared from another AWS account must be given as its full ARN. Names are case-sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#name | DataCfncompatSsmParameterListValue#name}

---

##### `allowedPattern`<sup>Optional</sup> <a name="allowedPattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.allowedPattern"></a>

- *Type:* java.lang.String

A regular expression **every element** must match in full.

~> A **cfncompat extension, not a polyfill.** CloudFormation's `AllowedPattern` on an SSM-typed `Parameter` validates the parameter **name**, not the resolved value (T2); it has no custom-regex validation of resolved SSM values at all. A synthesis backend must not map a `CfnParameter`'s constraints onto this argument.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#allowed_pattern | DataCfncompatSsmParameterListValue#allowed_pattern}

---

##### `allowedValues`<sup>Optional</sup> <a name="allowedValues" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.allowedValues"></a>

- *Type:* java.util.List<java.lang.String>

The exact set of values **every element** may take.

~> A **cfncompat extension, not a polyfill**, for the same reason as `allowed_pattern` (T2).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#allowed_values | DataCfncompatSsmParameterListValue#allowed_values}

---

##### `label`<sup>Optional</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.label"></a>

- *Type:* java.lang.String

Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`.

~> A **cfncompat extension, not a polyfill**: CloudFormation supports Systems Manager labels nowhere -- neither in a dynamic reference (T6d) nor behind a typed parameter (T1c). A synthesis backend translating CloudFormation input must never emit it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#label | DataCfncompatSsmParameterListValue#label}

---

##### `validate`<sup>Optional</sup> <a name="validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.validate"></a>

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether an AWS-specific `value_type` also checks that every element **exists** in this account and region, as CloudFormation does.

Defaults to `true`. The check is one batched API call for the whole list (`route53:GetHostedZone` excepted -- Route 53 has no batch read, so that one costs a call per distinct id).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#validate | DataCfncompatSsmParameterListValue#validate}

---

##### `valueType`<sup>Optional</sup> <a name="valueType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.valueType"></a>

- *Type:* java.lang.String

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

- *Type:* java.lang.Number

Pin the read to a specific parameter version.

Mutually exclusive with `label`. Unset means the latest version at read time.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#version | DataCfncompatSsmParameterListValue#version}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetAllowedPattern">resetAllowedPattern</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetAllowedValues">resetAllowedValues</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetLabel">resetLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetValidate">resetValidate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetValueType">resetValueType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetVersion">resetVersion</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `resetAllowedPattern` <a name="resetAllowedPattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetAllowedPattern"></a>

```java
public void resetAllowedPattern()
```

##### `resetAllowedValues` <a name="resetAllowedValues" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetAllowedValues"></a>

```java
public void resetAllowedValues()
```

##### `resetLabel` <a name="resetLabel" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetLabel"></a>

```java
public void resetLabel()
```

##### `resetValidate` <a name="resetValidate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetValidate"></a>

```java
public void resetValidate()
```

##### `resetValueType` <a name="resetValueType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetValueType"></a>

```java
public void resetValueType()
```

##### `resetVersion` <a name="resetVersion" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetVersion"></a>

```java
public void resetVersion()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataCfncompatSsmParameterListValue resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isConstruct"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_ssm_parameter_list_value.DataCfncompatSsmParameterListValue;

DataCfncompatSsmParameterListValue.isConstruct(java.lang.Object x)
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

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformElement"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_ssm_parameter_list_value.DataCfncompatSsmParameterListValue;

DataCfncompatSsmParameterListValue.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformDataSource"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_ssm_parameter_list_value.DataCfncompatSsmParameterListValue;

DataCfncompatSsmParameterListValue.isTerraformDataSource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformDataSource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_ssm_parameter_list_value.DataCfncompatSsmParameterListValue;

DataCfncompatSsmParameterListValue.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),DataCfncompatSsmParameterListValue.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a DataCfncompatSsmParameterListValue resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the DataCfncompatSsmParameterListValue to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing DataCfncompatSsmParameterListValue that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the DataCfncompatSsmParameterListValue to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.arn">arn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.lastModifiedDate">lastModifiedDate</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.rawValue">rawValue</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.resolvedVersion">resolvedVersion</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.type">type</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.values">values</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedPatternInput">allowedPatternInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedValuesInput">allowedValuesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.labelInput">labelInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.validateInput">validateInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.valueTypeInput">valueTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.versionInput">versionInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedPattern">allowedPattern</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedValues">allowedValues</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.label">label</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.validate">validate</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.valueType">valueType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.version">version</a></code> | <code>java.lang.Number</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.arn"></a>

```java
public java.lang.String getArn();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `lastModifiedDate`<sup>Required</sup> <a name="lastModifiedDate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.lastModifiedDate"></a>

```java
public java.lang.String getLastModifiedDate();
```

- *Type:* java.lang.String

---

##### `rawValue`<sup>Required</sup> <a name="rawValue" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.rawValue"></a>

```java
public java.lang.String getRawValue();
```

- *Type:* java.lang.String

---

##### `resolvedVersion`<sup>Required</sup> <a name="resolvedVersion" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.resolvedVersion"></a>

```java
public java.lang.Number getResolvedVersion();
```

- *Type:* java.lang.Number

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.values"></a>

```java
public java.util.List<java.lang.String> getValues();
```

- *Type:* java.util.List<java.lang.String>

---

##### `allowedPatternInput`<sup>Optional</sup> <a name="allowedPatternInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedPatternInput"></a>

```java
public java.lang.String getAllowedPatternInput();
```

- *Type:* java.lang.String

---

##### `allowedValuesInput`<sup>Optional</sup> <a name="allowedValuesInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedValuesInput"></a>

```java
public java.util.List<java.lang.String> getAllowedValuesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `labelInput`<sup>Optional</sup> <a name="labelInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.labelInput"></a>

```java
public java.lang.String getLabelInput();
```

- *Type:* java.lang.String

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `validateInput`<sup>Optional</sup> <a name="validateInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.validateInput"></a>

```java
public java.lang.Boolean|IResolvable getValidateInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `valueTypeInput`<sup>Optional</sup> <a name="valueTypeInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.valueTypeInput"></a>

```java
public java.lang.String getValueTypeInput();
```

- *Type:* java.lang.String

---

##### `versionInput`<sup>Optional</sup> <a name="versionInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.versionInput"></a>

```java
public java.lang.Number getVersionInput();
```

- *Type:* java.lang.Number

---

##### `allowedPattern`<sup>Required</sup> <a name="allowedPattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedPattern"></a>

```java
public java.lang.String getAllowedPattern();
```

- *Type:* java.lang.String

---

##### `allowedValues`<sup>Required</sup> <a name="allowedValues" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedValues"></a>

```java
public java.util.List<java.lang.String> getAllowedValues();
```

- *Type:* java.util.List<java.lang.String>

---

##### `label`<sup>Required</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `validate`<sup>Required</sup> <a name="validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.validate"></a>

```java
public java.lang.Boolean|IResolvable getValidate();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `valueType`<sup>Required</sup> <a name="valueType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.valueType"></a>

```java
public java.lang.String getValueType();
```

- *Type:* java.lang.String

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.version"></a>

```java
public java.lang.Number getVersion();
```

- *Type:* java.lang.Number

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### DataCfncompatSsmParameterListValueConfig <a name="DataCfncompatSsmParameterListValueConfig" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_ssm_parameter_list_value.DataCfncompatSsmParameterListValueConfig;

DataCfncompatSsmParameterListValueConfig.builder()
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
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.name">name</a></code> | <code>java.lang.String</code> | The Systems Manager parameter name, or its full ARN. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.allowedPattern">allowedPattern</a></code> | <code>java.lang.String</code> | A regular expression **every element** must match in full. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.allowedValues">allowedValues</a></code> | <code>java.util.List<java.lang.String></code> | The exact set of values **every element** may take. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.label">label</a></code> | <code>java.lang.String</code> | Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.validate">validate</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether an AWS-specific `value_type` also checks that every element **exists** in this account and region, as CloudFormation does. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.valueType">valueType</a></code> | <code>java.lang.String</code> | The CloudFormation **inner type** of `AWS::SSM::Parameter::Value<...>`, which decides how each element of the resolved list is validated. Defaults to `List<String>`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.version">version</a></code> | <code>java.lang.Number</code> | Pin the read to a specific parameter version. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

The Systems Manager parameter name, or its full ARN.

A parameter shared from another AWS account must be given as its full ARN. Names are case-sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#name | DataCfncompatSsmParameterListValue#name}

---

##### `allowedPattern`<sup>Optional</sup> <a name="allowedPattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.allowedPattern"></a>

```java
public java.lang.String getAllowedPattern();
```

- *Type:* java.lang.String

A regular expression **every element** must match in full.

~> A **cfncompat extension, not a polyfill.** CloudFormation's `AllowedPattern` on an SSM-typed `Parameter` validates the parameter **name**, not the resolved value (T2); it has no custom-regex validation of resolved SSM values at all. A synthesis backend must not map a `CfnParameter`'s constraints onto this argument.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#allowed_pattern | DataCfncompatSsmParameterListValue#allowed_pattern}

---

##### `allowedValues`<sup>Optional</sup> <a name="allowedValues" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.allowedValues"></a>

```java
public java.util.List<java.lang.String> getAllowedValues();
```

- *Type:* java.util.List<java.lang.String>

The exact set of values **every element** may take.

~> A **cfncompat extension, not a polyfill**, for the same reason as `allowed_pattern` (T2).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#allowed_values | DataCfncompatSsmParameterListValue#allowed_values}

---

##### `label`<sup>Optional</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`.

~> A **cfncompat extension, not a polyfill**: CloudFormation supports Systems Manager labels nowhere -- neither in a dynamic reference (T6d) nor behind a typed parameter (T1c). A synthesis backend translating CloudFormation input must never emit it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#label | DataCfncompatSsmParameterListValue#label}

---

##### `validate`<sup>Optional</sup> <a name="validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.validate"></a>

```java
public java.lang.Boolean|IResolvable getValidate();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether an AWS-specific `value_type` also checks that every element **exists** in this account and region, as CloudFormation does.

Defaults to `true`. The check is one batched API call for the whole list (`route53:GetHostedZone` excepted -- Route 53 has no batch read, so that one costs a call per distinct id).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#validate | DataCfncompatSsmParameterListValue#validate}

---

##### `valueType`<sup>Optional</sup> <a name="valueType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.valueType"></a>

```java
public java.lang.String getValueType();
```

- *Type:* java.lang.String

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

```java
public java.lang.Number getVersion();
```

- *Type:* java.lang.Number

Pin the read to a specific parameter version.

Mutually exclusive with `label`. Unset means the latest version at read time.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#version | DataCfncompatSsmParameterListValue#version}

---



