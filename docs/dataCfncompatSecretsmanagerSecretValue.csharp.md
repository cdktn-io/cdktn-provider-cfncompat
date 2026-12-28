# `dataCfncompatSecretsmanagerSecretValue` Submodule <a name="`dataCfncompatSecretsmanagerSecretValue` Submodule" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataCfncompatSecretsmanagerSecretValue <a name="DataCfncompatSecretsmanagerSecretValue" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value | cfncompat_secretsmanager_secret_value}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Cfncompat;

new DataCfncompatSecretsmanagerSecretValue(Construct Scope, string Id, DataCfncompatSecretsmanagerSecretValueConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig">DataCfncompatSecretsmanagerSecretValueConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig">DataCfncompatSecretsmanagerSecretValueConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetJsonKey">ResetJsonKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetSuppressStateWarning">ResetSuppressStateWarning</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetVersionId">ResetVersionId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetVersionStage">ResetVersionStage</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `ResetJsonKey` <a name="ResetJsonKey" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetJsonKey"></a>

```csharp
private void ResetJsonKey()
```

##### `ResetSuppressStateWarning` <a name="ResetSuppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetSuppressStateWarning"></a>

```csharp
private void ResetSuppressStateWarning()
```

##### `ResetVersionId` <a name="ResetVersionId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetVersionId"></a>

```csharp
private void ResetVersionId()
```

##### `ResetVersionStage` <a name="ResetVersionStage" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetVersionStage"></a>

```csharp
private void ResetVersionStage()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataCfncompatSecretsmanagerSecretValue resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Cfncompat;

DataCfncompatSecretsmanagerSecretValue.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Cfncompat;

DataCfncompatSecretsmanagerSecretValue.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformDataSource"></a>

```csharp
using Io.Cdktn.Providers.Cfncompat;

DataCfncompatSecretsmanagerSecretValue.IsTerraformDataSource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformDataSource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Cfncompat;

DataCfncompatSecretsmanagerSecretValue.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a DataCfncompatSecretsmanagerSecretValue resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataCfncompatSecretsmanagerSecretValue to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataCfncompatSecretsmanagerSecretValue that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the DataCfncompatSecretsmanagerSecretValue to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.arn">Arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.createdDate">CreatedDate</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.resolvedVersionId">ResolvedVersionId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStages">VersionStages</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.jsonKeyInput">JsonKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.secretIdInput">SecretIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.suppressStateWarningInput">SuppressStateWarningInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionIdInput">VersionIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStageInput">VersionStageInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.jsonKey">JsonKey</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.secretId">SecretId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.suppressStateWarning">SuppressStateWarning</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionId">VersionId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStage">VersionStage</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.arn"></a>

```csharp
public string Arn { get; }
```

- *Type:* string

---

##### `CreatedDate`<sup>Required</sup> <a name="CreatedDate" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.createdDate"></a>

```csharp
public string CreatedDate { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `ResolvedVersionId`<sup>Required</sup> <a name="ResolvedVersionId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.resolvedVersionId"></a>

```csharp
public string ResolvedVersionId { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `VersionStages`<sup>Required</sup> <a name="VersionStages" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStages"></a>

```csharp
public string[] VersionStages { get; }
```

- *Type:* string[]

---

##### `JsonKeyInput`<sup>Optional</sup> <a name="JsonKeyInput" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.jsonKeyInput"></a>

```csharp
public string JsonKeyInput { get; }
```

- *Type:* string

---

##### `SecretIdInput`<sup>Optional</sup> <a name="SecretIdInput" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.secretIdInput"></a>

```csharp
public string SecretIdInput { get; }
```

- *Type:* string

---

##### `SuppressStateWarningInput`<sup>Optional</sup> <a name="SuppressStateWarningInput" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.suppressStateWarningInput"></a>

```csharp
public bool|IResolvable SuppressStateWarningInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `VersionIdInput`<sup>Optional</sup> <a name="VersionIdInput" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionIdInput"></a>

```csharp
public string VersionIdInput { get; }
```

- *Type:* string

---

##### `VersionStageInput`<sup>Optional</sup> <a name="VersionStageInput" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStageInput"></a>

```csharp
public string VersionStageInput { get; }
```

- *Type:* string

---

##### `JsonKey`<sup>Required</sup> <a name="JsonKey" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.jsonKey"></a>

```csharp
public string JsonKey { get; }
```

- *Type:* string

---

##### `SecretId`<sup>Required</sup> <a name="SecretId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.secretId"></a>

```csharp
public string SecretId { get; }
```

- *Type:* string

---

##### `SuppressStateWarning`<sup>Required</sup> <a name="SuppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.suppressStateWarning"></a>

```csharp
public bool|IResolvable SuppressStateWarning { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `VersionId`<sup>Required</sup> <a name="VersionId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionId"></a>

```csharp
public string VersionId { get; }
```

- *Type:* string

---

##### `VersionStage`<sup>Required</sup> <a name="VersionStage" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStage"></a>

```csharp
public string VersionStage { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataCfncompatSecretsmanagerSecretValueConfig <a name="DataCfncompatSecretsmanagerSecretValueConfig" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Cfncompat;

new DataCfncompatSecretsmanagerSecretValueConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string SecretId,
    string JsonKey = null,
    bool|IResolvable SuppressStateWarning = null,
    string VersionId = null,
    string VersionStage = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.secretId">SecretId</a></code> | <code>string</code> | The name or ARN of the secret -- the `secret-id` segment of the dynamic reference. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.jsonKey">JsonKey</a></code> | <code>string</code> | The key of the key/value pair inside the JSON `SecretString` whose value to return -- the `json-key` segment. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.suppressStateWarning">SuppressStateWarning</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Suppress the per-read warning that the resolved secret is stored in Terraform state. Defaults to `false`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.versionId">VersionId</a></code> | <code>string</code> | The unique identifier of the secret version to read -- the `version-id` segment. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.versionStage">VersionStage</a></code> | <code>string</code> | The staging label of the secret version to read -- the `version-stage` segment. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `SecretId`<sup>Required</sup> <a name="SecretId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.secretId"></a>

```csharp
public string SecretId { get; set; }
```

- *Type:* string

The name or ARN of the secret -- the `secret-id` segment of the dynamic reference.

A secret in **another AWS account** must be given as its full ARN, exactly as CloudFormation requires.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#secret_id | DataCfncompatSecretsmanagerSecretValue#secret_id}

---

##### `JsonKey`<sup>Optional</sup> <a name="JsonKey" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.jsonKey"></a>

```csharp
public string JsonKey { get; set; }
```

- *Type:* string

The key of the key/value pair inside the JSON `SecretString` whose value to return -- the `json-key` segment.

Unset returns the entire `SecretString`.

The secret must then parse as a JSON **object** and contain the key; either failure is an error, as it is in CloudFormation. The key's value may be a JSON string, number or boolean (rendered as written); an object, array or `null` is an error, since there is no single string to substitute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#json_key | DataCfncompatSecretsmanagerSecretValue#json_key}

---

##### `SuppressStateWarning`<sup>Optional</sup> <a name="SuppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.suppressStateWarning"></a>

```csharp
public bool|IResolvable SuppressStateWarning { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Suppress the per-read warning that the resolved secret is stored in Terraform state. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#suppress_state_warning | DataCfncompatSecretsmanagerSecretValue#suppress_state_warning}

---

##### `VersionId`<sup>Optional</sup> <a name="VersionId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.versionId"></a>

```csharp
public string VersionId { get; set; }
```

- *Type:* string

The unique identifier of the secret version to read -- the `version-id` segment.

See `version_stage` for how the two interact.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#version_id | DataCfncompatSecretsmanagerSecretValue#version_id}

---

##### `VersionStage`<sup>Optional</sup> <a name="VersionStage" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.versionStage"></a>

```csharp
public string VersionStage { get; set; }
```

- *Type:* string

The staging label of the secret version to read -- the `version-stage` segment.

When neither `version_stage` nor `version_id` is set, Secrets Manager returns the `AWSCURRENT` version, which is also CloudFormation's default.

Both `version_stage` and `version_id` may be set: `GetSecretValue` then requires that the stage actually be attached to that version and errors if it is not. That is the API's own rule and this data source passes both through unchanged. Prefer setting neither, so secret rotation works without a configuration change.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#version_stage | DataCfncompatSecretsmanagerSecretValue#version_stage}

---



