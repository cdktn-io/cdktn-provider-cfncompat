# `dataCfncompatSsmSecureParameterValue` Submodule <a name="`dataCfncompatSsmSecureParameterValue` Submodule" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataCfncompatSsmSecureParameterValue <a name="DataCfncompatSsmSecureParameterValue" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value | cfncompat_ssm_secure_parameter_value}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Cfncompat;

new DataCfncompatSsmSecureParameterValue(Construct Scope, string Id, DataCfncompatSsmSecureParameterValueConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig">DataCfncompatSsmSecureParameterValueConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig">DataCfncompatSsmSecureParameterValueConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetLabel">ResetLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetSuppressStateWarning">ResetSuppressStateWarning</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetVersion">ResetVersion</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `ResetLabel` <a name="ResetLabel" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetLabel"></a>

```csharp
private void ResetLabel()
```

##### `ResetSuppressStateWarning` <a name="ResetSuppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetSuppressStateWarning"></a>

```csharp
private void ResetSuppressStateWarning()
```

##### `ResetVersion` <a name="ResetVersion" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetVersion"></a>

```csharp
private void ResetVersion()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataCfncompatSsmSecureParameterValue resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Cfncompat;

DataCfncompatSsmSecureParameterValue.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Cfncompat;

DataCfncompatSsmSecureParameterValue.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformDataSource"></a>

```csharp
using Io.Cdktn.Providers.Cfncompat;

DataCfncompatSsmSecureParameterValue.IsTerraformDataSource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformDataSource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Cfncompat;

DataCfncompatSsmSecureParameterValue.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a DataCfncompatSsmSecureParameterValue resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataCfncompatSsmSecureParameterValue to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataCfncompatSsmSecureParameterValue that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the DataCfncompatSsmSecureParameterValue to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.arn">Arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.lastModifiedDate">LastModifiedDate</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.resolvedVersion">ResolvedVersion</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.type">Type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.labelInput">LabelInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.suppressStateWarningInput">SuppressStateWarningInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.versionInput">VersionInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.label">Label</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.suppressStateWarning">SuppressStateWarning</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.version">Version</a></code> | <code>double</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.arn"></a>

```csharp
public string Arn { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `LastModifiedDate`<sup>Required</sup> <a name="LastModifiedDate" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.lastModifiedDate"></a>

```csharp
public string LastModifiedDate { get; }
```

- *Type:* string

---

##### `ResolvedVersion`<sup>Required</sup> <a name="ResolvedVersion" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.resolvedVersion"></a>

```csharp
public double ResolvedVersion { get; }
```

- *Type:* double

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.type"></a>

```csharp
public string Type { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `LabelInput`<sup>Optional</sup> <a name="LabelInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.labelInput"></a>

```csharp
public string LabelInput { get; }
```

- *Type:* string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `SuppressStateWarningInput`<sup>Optional</sup> <a name="SuppressStateWarningInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.suppressStateWarningInput"></a>

```csharp
public bool|IResolvable SuppressStateWarningInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `VersionInput`<sup>Optional</sup> <a name="VersionInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.versionInput"></a>

```csharp
public double VersionInput { get; }
```

- *Type:* double

---

##### `Label`<sup>Required</sup> <a name="Label" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.label"></a>

```csharp
public string Label { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `SuppressStateWarning`<sup>Required</sup> <a name="SuppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.suppressStateWarning"></a>

```csharp
public bool|IResolvable SuppressStateWarning { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `Version`<sup>Required</sup> <a name="Version" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.version"></a>

```csharp
public double Version { get; }
```

- *Type:* double

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataCfncompatSsmSecureParameterValueConfig <a name="DataCfncompatSsmSecureParameterValueConfig" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Cfncompat;

new DataCfncompatSsmSecureParameterValueConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string Name,
    string Label = null,
    bool|IResolvable SuppressStateWarning = null,
    double Version = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.name">Name</a></code> | <code>string</code> | The Systems Manager parameter name, or its full ARN. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.label">Label</a></code> | <code>string</code> | Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.suppressStateWarning">SuppressStateWarning</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Suppress the per-read warning that the decrypted value is stored in Terraform state. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.version">Version</a></code> | <code>double</code> | Pin the read to a specific parameter version, as the `version` segment of `{{resolve:ssm-secure:name:version}}` does. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

The Systems Manager parameter name, or its full ARN.

Names are case-sensitive. CloudFormation cannot read a secure string from another account or a public parameter; this data source is a superset there, because `GetParameter` is.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#name | DataCfncompatSsmSecureParameterValue#name}

---

##### `Label`<sup>Optional</sup> <a name="Label" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.label"></a>

```csharp
public string Label { get; set; }
```

- *Type:* string

Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`.

~> A **cfncompat extension, not a polyfill**: a label in an `ssm-secure` reference is rejected by CloudFormation with *"Incorrect format is used in the following SSM reference"* (T8e). A synthesis backend must never emit it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#label | DataCfncompatSsmSecureParameterValue#label}

---

##### `SuppressStateWarning`<sup>Optional</sup> <a name="SuppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.suppressStateWarning"></a>

```csharp
public bool|IResolvable SuppressStateWarning { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Suppress the per-read warning that the decrypted value is stored in Terraform state.

Defaults to `false`. Set it to `true` once the state-exposure trade-off has been consciously accepted (for example under OpenTofu state encryption), so the warning does not drown out real diagnostics on every plan.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#suppress_state_warning | DataCfncompatSsmSecureParameterValue#suppress_state_warning}

---

##### `Version`<sup>Optional</sup> <a name="Version" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.version"></a>

```csharp
public double Version { get; set; }
```

- *Type:* double

Pin the read to a specific parameter version, as the `version` segment of `{{resolve:ssm-secure:name:version}}` does.

Mutually exclusive with `label`. Unset means the latest version at read time.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#version | DataCfncompatSsmSecureParameterValue#version}

---



