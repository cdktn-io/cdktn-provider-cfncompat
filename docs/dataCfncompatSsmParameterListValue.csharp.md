# `dataCfncompatSsmParameterListValue` Submodule <a name="`dataCfncompatSsmParameterListValue` Submodule" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataCfncompatSsmParameterListValue <a name="DataCfncompatSsmParameterListValue" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value | cfncompat_ssm_parameter_list_value}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Cfncompat;

new DataCfncompatSsmParameterListValue(Construct Scope, string Id, DataCfncompatSsmParameterListValueConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig">DataCfncompatSsmParameterListValueConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig">DataCfncompatSsmParameterListValueConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetAllowedPattern">ResetAllowedPattern</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetAllowedValues">ResetAllowedValues</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetLabel">ResetLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetValidate">ResetValidate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetValueType">ResetValueType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetVersion">ResetVersion</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `ResetAllowedPattern` <a name="ResetAllowedPattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetAllowedPattern"></a>

```csharp
private void ResetAllowedPattern()
```

##### `ResetAllowedValues` <a name="ResetAllowedValues" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetAllowedValues"></a>

```csharp
private void ResetAllowedValues()
```

##### `ResetLabel` <a name="ResetLabel" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetLabel"></a>

```csharp
private void ResetLabel()
```

##### `ResetValidate` <a name="ResetValidate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetValidate"></a>

```csharp
private void ResetValidate()
```

##### `ResetValueType` <a name="ResetValueType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetValueType"></a>

```csharp
private void ResetValueType()
```

##### `ResetVersion` <a name="ResetVersion" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetVersion"></a>

```csharp
private void ResetVersion()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataCfncompatSsmParameterListValue resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Cfncompat;

DataCfncompatSsmParameterListValue.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Cfncompat;

DataCfncompatSsmParameterListValue.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformDataSource"></a>

```csharp
using Io.Cdktn.Providers.Cfncompat;

DataCfncompatSsmParameterListValue.IsTerraformDataSource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformDataSource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Cfncompat;

DataCfncompatSsmParameterListValue.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a DataCfncompatSsmParameterListValue resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataCfncompatSsmParameterListValue to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataCfncompatSsmParameterListValue that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the DataCfncompatSsmParameterListValue to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.arn">Arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.lastModifiedDate">LastModifiedDate</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.rawValue">RawValue</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.resolvedVersion">ResolvedVersion</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.type">Type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.values">Values</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedPatternInput">AllowedPatternInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedValuesInput">AllowedValuesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.labelInput">LabelInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.validateInput">ValidateInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.valueTypeInput">ValueTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.versionInput">VersionInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedPattern">AllowedPattern</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedValues">AllowedValues</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.label">Label</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.validate">Validate</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.valueType">ValueType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.version">Version</a></code> | <code>double</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.arn"></a>

```csharp
public string Arn { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `LastModifiedDate`<sup>Required</sup> <a name="LastModifiedDate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.lastModifiedDate"></a>

```csharp
public string LastModifiedDate { get; }
```

- *Type:* string

---

##### `RawValue`<sup>Required</sup> <a name="RawValue" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.rawValue"></a>

```csharp
public string RawValue { get; }
```

- *Type:* string

---

##### `ResolvedVersion`<sup>Required</sup> <a name="ResolvedVersion" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.resolvedVersion"></a>

```csharp
public double ResolvedVersion { get; }
```

- *Type:* double

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.type"></a>

```csharp
public string Type { get; }
```

- *Type:* string

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.values"></a>

```csharp
public string[] Values { get; }
```

- *Type:* string[]

---

##### `AllowedPatternInput`<sup>Optional</sup> <a name="AllowedPatternInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedPatternInput"></a>

```csharp
public string AllowedPatternInput { get; }
```

- *Type:* string

---

##### `AllowedValuesInput`<sup>Optional</sup> <a name="AllowedValuesInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedValuesInput"></a>

```csharp
public string[] AllowedValuesInput { get; }
```

- *Type:* string[]

---

##### `LabelInput`<sup>Optional</sup> <a name="LabelInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.labelInput"></a>

```csharp
public string LabelInput { get; }
```

- *Type:* string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `ValidateInput`<sup>Optional</sup> <a name="ValidateInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.validateInput"></a>

```csharp
public bool|IResolvable ValidateInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `ValueTypeInput`<sup>Optional</sup> <a name="ValueTypeInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.valueTypeInput"></a>

```csharp
public string ValueTypeInput { get; }
```

- *Type:* string

---

##### `VersionInput`<sup>Optional</sup> <a name="VersionInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.versionInput"></a>

```csharp
public double VersionInput { get; }
```

- *Type:* double

---

##### `AllowedPattern`<sup>Required</sup> <a name="AllowedPattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedPattern"></a>

```csharp
public string AllowedPattern { get; }
```

- *Type:* string

---

##### `AllowedValues`<sup>Required</sup> <a name="AllowedValues" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedValues"></a>

```csharp
public string[] AllowedValues { get; }
```

- *Type:* string[]

---

##### `Label`<sup>Required</sup> <a name="Label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.label"></a>

```csharp
public string Label { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `Validate`<sup>Required</sup> <a name="Validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.validate"></a>

```csharp
public bool|IResolvable Validate { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `ValueType`<sup>Required</sup> <a name="ValueType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.valueType"></a>

```csharp
public string ValueType { get; }
```

- *Type:* string

---

##### `Version`<sup>Required</sup> <a name="Version" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.version"></a>

```csharp
public double Version { get; }
```

- *Type:* double

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataCfncompatSsmParameterListValueConfig <a name="DataCfncompatSsmParameterListValueConfig" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Cfncompat;

new DataCfncompatSsmParameterListValueConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string Name,
    string AllowedPattern = null,
    string[] AllowedValues = null,
    string Label = null,
    bool|IResolvable Validate = null,
    string ValueType = null,
    double Version = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.name">Name</a></code> | <code>string</code> | The Systems Manager parameter name, or its full ARN. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.allowedPattern">AllowedPattern</a></code> | <code>string</code> | A regular expression **every element** must match in full. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.allowedValues">AllowedValues</a></code> | <code>string[]</code> | The exact set of values **every element** may take. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.label">Label</a></code> | <code>string</code> | Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.validate">Validate</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether an AWS-specific `value_type` also checks that every element **exists** in this account and region, as CloudFormation does. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.valueType">ValueType</a></code> | <code>string</code> | The CloudFormation **inner type** of `AWS::SSM::Parameter::Value<...>`, which decides how each element of the resolved list is validated. Defaults to `List<String>`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.version">Version</a></code> | <code>double</code> | Pin the read to a specific parameter version. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

The Systems Manager parameter name, or its full ARN.

A parameter shared from another AWS account must be given as its full ARN. Names are case-sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#name | DataCfncompatSsmParameterListValue#name}

---

##### `AllowedPattern`<sup>Optional</sup> <a name="AllowedPattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.allowedPattern"></a>

```csharp
public string AllowedPattern { get; set; }
```

- *Type:* string

A regular expression **every element** must match in full.

~> A **cfncompat extension, not a polyfill.** CloudFormation's `AllowedPattern` on an SSM-typed `Parameter` validates the parameter **name**, not the resolved value (T2); it has no custom-regex validation of resolved SSM values at all. A synthesis backend must not map a `CfnParameter`'s constraints onto this argument.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#allowed_pattern | DataCfncompatSsmParameterListValue#allowed_pattern}

---

##### `AllowedValues`<sup>Optional</sup> <a name="AllowedValues" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.allowedValues"></a>

```csharp
public string[] AllowedValues { get; set; }
```

- *Type:* string[]

The exact set of values **every element** may take.

~> A **cfncompat extension, not a polyfill**, for the same reason as `allowed_pattern` (T2).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#allowed_values | DataCfncompatSsmParameterListValue#allowed_values}

---

##### `Label`<sup>Optional</sup> <a name="Label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.label"></a>

```csharp
public string Label { get; set; }
```

- *Type:* string

Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`.

~> A **cfncompat extension, not a polyfill**: CloudFormation supports Systems Manager labels nowhere -- neither in a dynamic reference (T6d) nor behind a typed parameter (T1c). A synthesis backend translating CloudFormation input must never emit it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#label | DataCfncompatSsmParameterListValue#label}

---

##### `Validate`<sup>Optional</sup> <a name="Validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.validate"></a>

```csharp
public bool|IResolvable Validate { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether an AWS-specific `value_type` also checks that every element **exists** in this account and region, as CloudFormation does.

Defaults to `true`. The check is one batched API call for the whole list (`route53:GetHostedZone` excepted -- Route 53 has no batch read, so that one costs a call per distinct id).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#validate | DataCfncompatSsmParameterListValue#validate}

---

##### `ValueType`<sup>Optional</sup> <a name="ValueType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.valueType"></a>

```csharp
public string ValueType { get; set; }
```

- *Type:* string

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

##### `Version`<sup>Optional</sup> <a name="Version" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.version"></a>

```csharp
public double Version { get; set; }
```

- *Type:* double

Pin the read to a specific parameter version.

Mutually exclusive with `label`. Unset means the latest version at read time.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#version | DataCfncompatSsmParameterListValue#version}

---



