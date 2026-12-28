# `dataCfncompatSsmSecureParameterValue` Submodule <a name="`dataCfncompatSsmSecureParameterValue` Submodule" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataCfncompatSsmSecureParameterValue <a name="DataCfncompatSsmSecureParameterValue" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value | cfncompat_ssm_secure_parameter_value}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_ssm_secure_parameter_value.DataCfncompatSsmSecureParameterValue;

DataCfncompatSsmSecureParameterValue.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .name(java.lang.String)
//  .label(java.lang.String)
//  .suppressStateWarning(java.lang.Boolean|IResolvable)
//  .version(java.lang.Number)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | The Systems Manager parameter name, or its full ARN. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.label">label</a></code> | <code>java.lang.String</code> | Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.suppressStateWarning">suppressStateWarning</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Suppress the per-read warning that the decrypted value is stored in Terraform state. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.version">version</a></code> | <code>java.lang.Number</code> | Pin the read to a specific parameter version, as the `version` segment of `{{resolve:ssm-secure:name:version}}` does. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.name"></a>

- *Type:* java.lang.String

The Systems Manager parameter name, or its full ARN.

Names are case-sensitive. CloudFormation cannot read a secure string from another account or a public parameter; this data source is a superset there, because `GetParameter` is.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#name | DataCfncompatSsmSecureParameterValue#name}

---

##### `label`<sup>Optional</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.label"></a>

- *Type:* java.lang.String

Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`.

~> A **cfncompat extension, not a polyfill**: a label in an `ssm-secure` reference is rejected by CloudFormation with *"Incorrect format is used in the following SSM reference"* (T8e). A synthesis backend must never emit it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#label | DataCfncompatSsmSecureParameterValue#label}

---

##### `suppressStateWarning`<sup>Optional</sup> <a name="suppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.suppressStateWarning"></a>

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Suppress the per-read warning that the decrypted value is stored in Terraform state.

Defaults to `false`. Set it to `true` once the state-exposure trade-off has been consciously accepted (for example under OpenTofu state encryption), so the warning does not drown out real diagnostics on every plan.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#suppress_state_warning | DataCfncompatSsmSecureParameterValue#suppress_state_warning}

---

##### `version`<sup>Optional</sup> <a name="version" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.version"></a>

- *Type:* java.lang.Number

Pin the read to a specific parameter version, as the `version` segment of `{{resolve:ssm-secure:name:version}}` does.

Mutually exclusive with `label`. Unset means the latest version at read time.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#version | DataCfncompatSsmSecureParameterValue#version}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetLabel">resetLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetSuppressStateWarning">resetSuppressStateWarning</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetVersion">resetVersion</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `resetLabel` <a name="resetLabel" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetLabel"></a>

```java
public void resetLabel()
```

##### `resetSuppressStateWarning` <a name="resetSuppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetSuppressStateWarning"></a>

```java
public void resetSuppressStateWarning()
```

##### `resetVersion` <a name="resetVersion" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetVersion"></a>

```java
public void resetVersion()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataCfncompatSsmSecureParameterValue resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isConstruct"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_ssm_secure_parameter_value.DataCfncompatSsmSecureParameterValue;

DataCfncompatSsmSecureParameterValue.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformElement"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_ssm_secure_parameter_value.DataCfncompatSsmSecureParameterValue;

DataCfncompatSsmSecureParameterValue.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformDataSource"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_ssm_secure_parameter_value.DataCfncompatSsmSecureParameterValue;

DataCfncompatSsmSecureParameterValue.isTerraformDataSource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformDataSource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_ssm_secure_parameter_value.DataCfncompatSsmSecureParameterValue;

DataCfncompatSsmSecureParameterValue.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),DataCfncompatSsmSecureParameterValue.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a DataCfncompatSsmSecureParameterValue resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the DataCfncompatSsmSecureParameterValue to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing DataCfncompatSsmSecureParameterValue that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the DataCfncompatSsmSecureParameterValue to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.arn">arn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.lastModifiedDate">lastModifiedDate</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.resolvedVersion">resolvedVersion</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.type">type</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.labelInput">labelInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.suppressStateWarningInput">suppressStateWarningInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.versionInput">versionInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.label">label</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.suppressStateWarning">suppressStateWarning</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.version">version</a></code> | <code>java.lang.Number</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.arn"></a>

```java
public java.lang.String getArn();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `lastModifiedDate`<sup>Required</sup> <a name="lastModifiedDate" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.lastModifiedDate"></a>

```java
public java.lang.String getLastModifiedDate();
```

- *Type:* java.lang.String

---

##### `resolvedVersion`<sup>Required</sup> <a name="resolvedVersion" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.resolvedVersion"></a>

```java
public java.lang.Number getResolvedVersion();
```

- *Type:* java.lang.Number

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `labelInput`<sup>Optional</sup> <a name="labelInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.labelInput"></a>

```java
public java.lang.String getLabelInput();
```

- *Type:* java.lang.String

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `suppressStateWarningInput`<sup>Optional</sup> <a name="suppressStateWarningInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.suppressStateWarningInput"></a>

```java
public java.lang.Boolean|IResolvable getSuppressStateWarningInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `versionInput`<sup>Optional</sup> <a name="versionInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.versionInput"></a>

```java
public java.lang.Number getVersionInput();
```

- *Type:* java.lang.Number

---

##### `label`<sup>Required</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `suppressStateWarning`<sup>Required</sup> <a name="suppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.suppressStateWarning"></a>

```java
public java.lang.Boolean|IResolvable getSuppressStateWarning();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.version"></a>

```java
public java.lang.Number getVersion();
```

- *Type:* java.lang.Number

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### DataCfncompatSsmSecureParameterValueConfig <a name="DataCfncompatSsmSecureParameterValueConfig" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_ssm_secure_parameter_value.DataCfncompatSsmSecureParameterValueConfig;

DataCfncompatSsmSecureParameterValueConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .name(java.lang.String)
//  .label(java.lang.String)
//  .suppressStateWarning(java.lang.Boolean|IResolvable)
//  .version(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.name">name</a></code> | <code>java.lang.String</code> | The Systems Manager parameter name, or its full ARN. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.label">label</a></code> | <code>java.lang.String</code> | Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.suppressStateWarning">suppressStateWarning</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Suppress the per-read warning that the decrypted value is stored in Terraform state. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.version">version</a></code> | <code>java.lang.Number</code> | Pin the read to a specific parameter version, as the `version` segment of `{{resolve:ssm-secure:name:version}}` does. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

The Systems Manager parameter name, or its full ARN.

Names are case-sensitive. CloudFormation cannot read a secure string from another account or a public parameter; this data source is a superset there, because `GetParameter` is.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#name | DataCfncompatSsmSecureParameterValue#name}

---

##### `label`<sup>Optional</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`.

~> A **cfncompat extension, not a polyfill**: a label in an `ssm-secure` reference is rejected by CloudFormation with *"Incorrect format is used in the following SSM reference"* (T8e). A synthesis backend must never emit it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#label | DataCfncompatSsmSecureParameterValue#label}

---

##### `suppressStateWarning`<sup>Optional</sup> <a name="suppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.suppressStateWarning"></a>

```java
public java.lang.Boolean|IResolvable getSuppressStateWarning();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Suppress the per-read warning that the decrypted value is stored in Terraform state.

Defaults to `false`. Set it to `true` once the state-exposure trade-off has been consciously accepted (for example under OpenTofu state encryption), so the warning does not drown out real diagnostics on every plan.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#suppress_state_warning | DataCfncompatSsmSecureParameterValue#suppress_state_warning}

---

##### `version`<sup>Optional</sup> <a name="version" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.version"></a>

```java
public java.lang.Number getVersion();
```

- *Type:* java.lang.Number

Pin the read to a specific parameter version, as the `version` segment of `{{resolve:ssm-secure:name:version}}` does.

Mutually exclusive with `label`. Unset means the latest version at read time.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#version | DataCfncompatSsmSecureParameterValue#version}

---



