# `dataCfncompatSecretsmanagerSecretValue` Submodule <a name="`dataCfncompatSecretsmanagerSecretValue` Submodule" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataCfncompatSecretsmanagerSecretValue <a name="DataCfncompatSecretsmanagerSecretValue" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value | cfncompat_secretsmanager_secret_value}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_secretsmanager_secret_value.DataCfncompatSecretsmanagerSecretValue;

DataCfncompatSecretsmanagerSecretValue.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .secretId(java.lang.String)
//  .jsonKey(java.lang.String)
//  .suppressStateWarning(java.lang.Boolean|IResolvable)
//  .versionId(java.lang.String)
//  .versionStage(java.lang.String)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.secretId">secretId</a></code> | <code>java.lang.String</code> | The name or ARN of the secret -- the `secret-id` segment of the dynamic reference. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.jsonKey">jsonKey</a></code> | <code>java.lang.String</code> | The key of the key/value pair inside the JSON `SecretString` whose value to return -- the `json-key` segment. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.suppressStateWarning">suppressStateWarning</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Suppress the per-read warning that the resolved secret is stored in Terraform state. Defaults to `false`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.versionId">versionId</a></code> | <code>java.lang.String</code> | The unique identifier of the secret version to read -- the `version-id` segment. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.versionStage">versionStage</a></code> | <code>java.lang.String</code> | The staging label of the secret version to read -- the `version-stage` segment. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.secretId"></a>

- *Type:* java.lang.String

The name or ARN of the secret -- the `secret-id` segment of the dynamic reference.

A secret in **another AWS account** must be given as its full ARN, exactly as CloudFormation requires.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#secret_id | DataCfncompatSecretsmanagerSecretValue#secret_id}

---

##### `jsonKey`<sup>Optional</sup> <a name="jsonKey" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.jsonKey"></a>

- *Type:* java.lang.String

The key of the key/value pair inside the JSON `SecretString` whose value to return -- the `json-key` segment.

Unset returns the entire `SecretString`.

The secret must then parse as a JSON **object** and contain the key; either failure is an error, as it is in CloudFormation. The key's value may be a JSON string, number or boolean (rendered as written); an object, array or `null` is an error, since there is no single string to substitute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#json_key | DataCfncompatSecretsmanagerSecretValue#json_key}

---

##### `suppressStateWarning`<sup>Optional</sup> <a name="suppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.suppressStateWarning"></a>

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Suppress the per-read warning that the resolved secret is stored in Terraform state. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#suppress_state_warning | DataCfncompatSecretsmanagerSecretValue#suppress_state_warning}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.versionId"></a>

- *Type:* java.lang.String

The unique identifier of the secret version to read -- the `version-id` segment.

See `version_stage` for how the two interact.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#version_id | DataCfncompatSecretsmanagerSecretValue#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.versionStage"></a>

- *Type:* java.lang.String

The staging label of the secret version to read -- the `version-stage` segment.

When neither `version_stage` nor `version_id` is set, Secrets Manager returns the `AWSCURRENT` version, which is also CloudFormation's default.

Both `version_stage` and `version_id` may be set: `GetSecretValue` then requires that the stage actually be attached to that version and errors if it is not. That is the API's own rule and this data source passes both through unchanged. Prefer setting neither, so secret rotation works without a configuration change.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#version_stage | DataCfncompatSecretsmanagerSecretValue#version_stage}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetJsonKey">resetJsonKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetSuppressStateWarning">resetSuppressStateWarning</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetVersionId">resetVersionId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetVersionStage">resetVersionStage</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `resetJsonKey` <a name="resetJsonKey" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetJsonKey"></a>

```java
public void resetJsonKey()
```

##### `resetSuppressStateWarning` <a name="resetSuppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetSuppressStateWarning"></a>

```java
public void resetSuppressStateWarning()
```

##### `resetVersionId` <a name="resetVersionId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetVersionId"></a>

```java
public void resetVersionId()
```

##### `resetVersionStage` <a name="resetVersionStage" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetVersionStage"></a>

```java
public void resetVersionStage()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataCfncompatSecretsmanagerSecretValue resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isConstruct"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_secretsmanager_secret_value.DataCfncompatSecretsmanagerSecretValue;

DataCfncompatSecretsmanagerSecretValue.isConstruct(java.lang.Object x)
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

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformElement"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_secretsmanager_secret_value.DataCfncompatSecretsmanagerSecretValue;

DataCfncompatSecretsmanagerSecretValue.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformDataSource"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_secretsmanager_secret_value.DataCfncompatSecretsmanagerSecretValue;

DataCfncompatSecretsmanagerSecretValue.isTerraformDataSource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformDataSource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_secretsmanager_secret_value.DataCfncompatSecretsmanagerSecretValue;

DataCfncompatSecretsmanagerSecretValue.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),DataCfncompatSecretsmanagerSecretValue.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a DataCfncompatSecretsmanagerSecretValue resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the DataCfncompatSecretsmanagerSecretValue to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing DataCfncompatSecretsmanagerSecretValue that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the DataCfncompatSecretsmanagerSecretValue to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.arn">arn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.createdDate">createdDate</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.resolvedVersionId">resolvedVersionId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.value">value</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStages">versionStages</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.jsonKeyInput">jsonKeyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.secretIdInput">secretIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.suppressStateWarningInput">suppressStateWarningInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionIdInput">versionIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStageInput">versionStageInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.jsonKey">jsonKey</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.secretId">secretId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.suppressStateWarning">suppressStateWarning</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionId">versionId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStage">versionStage</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.arn"></a>

```java
public java.lang.String getArn();
```

- *Type:* java.lang.String

---

##### `createdDate`<sup>Required</sup> <a name="createdDate" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.createdDate"></a>

```java
public java.lang.String getCreatedDate();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `resolvedVersionId`<sup>Required</sup> <a name="resolvedVersionId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.resolvedVersionId"></a>

```java
public java.lang.String getResolvedVersionId();
```

- *Type:* java.lang.String

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.value"></a>

```java
public java.lang.String getValue();
```

- *Type:* java.lang.String

---

##### `versionStages`<sup>Required</sup> <a name="versionStages" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStages"></a>

```java
public java.util.List<java.lang.String> getVersionStages();
```

- *Type:* java.util.List<java.lang.String>

---

##### `jsonKeyInput`<sup>Optional</sup> <a name="jsonKeyInput" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.jsonKeyInput"></a>

```java
public java.lang.String getJsonKeyInput();
```

- *Type:* java.lang.String

---

##### `secretIdInput`<sup>Optional</sup> <a name="secretIdInput" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.secretIdInput"></a>

```java
public java.lang.String getSecretIdInput();
```

- *Type:* java.lang.String

---

##### `suppressStateWarningInput`<sup>Optional</sup> <a name="suppressStateWarningInput" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.suppressStateWarningInput"></a>

```java
public java.lang.Boolean|IResolvable getSuppressStateWarningInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `versionIdInput`<sup>Optional</sup> <a name="versionIdInput" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionIdInput"></a>

```java
public java.lang.String getVersionIdInput();
```

- *Type:* java.lang.String

---

##### `versionStageInput`<sup>Optional</sup> <a name="versionStageInput" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStageInput"></a>

```java
public java.lang.String getVersionStageInput();
```

- *Type:* java.lang.String

---

##### `jsonKey`<sup>Required</sup> <a name="jsonKey" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.jsonKey"></a>

```java
public java.lang.String getJsonKey();
```

- *Type:* java.lang.String

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.secretId"></a>

```java
public java.lang.String getSecretId();
```

- *Type:* java.lang.String

---

##### `suppressStateWarning`<sup>Required</sup> <a name="suppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.suppressStateWarning"></a>

```java
public java.lang.Boolean|IResolvable getSuppressStateWarning();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `versionId`<sup>Required</sup> <a name="versionId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionId"></a>

```java
public java.lang.String getVersionId();
```

- *Type:* java.lang.String

---

##### `versionStage`<sup>Required</sup> <a name="versionStage" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStage"></a>

```java
public java.lang.String getVersionStage();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### DataCfncompatSecretsmanagerSecretValueConfig <a name="DataCfncompatSecretsmanagerSecretValueConfig" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.Initializer"></a>

```java
import io.cdktn.providers.cfncompat.data_cfncompat_secretsmanager_secret_value.DataCfncompatSecretsmanagerSecretValueConfig;

DataCfncompatSecretsmanagerSecretValueConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .secretId(java.lang.String)
//  .jsonKey(java.lang.String)
//  .suppressStateWarning(java.lang.Boolean|IResolvable)
//  .versionId(java.lang.String)
//  .versionStage(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.secretId">secretId</a></code> | <code>java.lang.String</code> | The name or ARN of the secret -- the `secret-id` segment of the dynamic reference. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.jsonKey">jsonKey</a></code> | <code>java.lang.String</code> | The key of the key/value pair inside the JSON `SecretString` whose value to return -- the `json-key` segment. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.suppressStateWarning">suppressStateWarning</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Suppress the per-read warning that the resolved secret is stored in Terraform state. Defaults to `false`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.versionId">versionId</a></code> | <code>java.lang.String</code> | The unique identifier of the secret version to read -- the `version-id` segment. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.versionStage">versionStage</a></code> | <code>java.lang.String</code> | The staging label of the secret version to read -- the `version-stage` segment. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.secretId"></a>

```java
public java.lang.String getSecretId();
```

- *Type:* java.lang.String

The name or ARN of the secret -- the `secret-id` segment of the dynamic reference.

A secret in **another AWS account** must be given as its full ARN, exactly as CloudFormation requires.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#secret_id | DataCfncompatSecretsmanagerSecretValue#secret_id}

---

##### `jsonKey`<sup>Optional</sup> <a name="jsonKey" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.jsonKey"></a>

```java
public java.lang.String getJsonKey();
```

- *Type:* java.lang.String

The key of the key/value pair inside the JSON `SecretString` whose value to return -- the `json-key` segment.

Unset returns the entire `SecretString`.

The secret must then parse as a JSON **object** and contain the key; either failure is an error, as it is in CloudFormation. The key's value may be a JSON string, number or boolean (rendered as written); an object, array or `null` is an error, since there is no single string to substitute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#json_key | DataCfncompatSecretsmanagerSecretValue#json_key}

---

##### `suppressStateWarning`<sup>Optional</sup> <a name="suppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.suppressStateWarning"></a>

```java
public java.lang.Boolean|IResolvable getSuppressStateWarning();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Suppress the per-read warning that the resolved secret is stored in Terraform state. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#suppress_state_warning | DataCfncompatSecretsmanagerSecretValue#suppress_state_warning}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.versionId"></a>

```java
public java.lang.String getVersionId();
```

- *Type:* java.lang.String

The unique identifier of the secret version to read -- the `version-id` segment.

See `version_stage` for how the two interact.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#version_id | DataCfncompatSecretsmanagerSecretValue#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.versionStage"></a>

```java
public java.lang.String getVersionStage();
```

- *Type:* java.lang.String

The staging label of the secret version to read -- the `version-stage` segment.

When neither `version_stage` nor `version_id` is set, Secrets Manager returns the `AWSCURRENT` version, which is also CloudFormation's default.

Both `version_stage` and `version_id` may be set: `GetSecretValue` then requires that the stage actually be attached to that version and errors if it is not. That is the API's own rule and this data source passes both through unchanged. Prefer setting neither, so secret rotation works without a configuration change.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#version_stage | DataCfncompatSecretsmanagerSecretValue#version_stage}

---



