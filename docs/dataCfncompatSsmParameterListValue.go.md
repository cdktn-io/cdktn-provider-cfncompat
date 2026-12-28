# `dataCfncompatSsmParameterListValue` Submodule <a name="`dataCfncompatSsmParameterListValue` Submodule" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataCfncompatSsmParameterListValue <a name="DataCfncompatSsmParameterListValue" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value | cfncompat_ssm_parameter_list_value}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/datacfncompatssmparameterlistvalue"

datacfncompatssmparameterlistvalue.NewDataCfncompatSsmParameterListValue(scope Construct, id *string, config DataCfncompatSsmParameterListValueConfig) DataCfncompatSsmParameterListValue
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig">DataCfncompatSsmParameterListValueConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.config"></a>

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

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `ResetAllowedPattern` <a name="ResetAllowedPattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetAllowedPattern"></a>

```go
func ResetAllowedPattern()
```

##### `ResetAllowedValues` <a name="ResetAllowedValues" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetAllowedValues"></a>

```go
func ResetAllowedValues()
```

##### `ResetLabel` <a name="ResetLabel" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetLabel"></a>

```go
func ResetLabel()
```

##### `ResetValidate` <a name="ResetValidate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetValidate"></a>

```go
func ResetValidate()
```

##### `ResetValueType` <a name="ResetValueType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetValueType"></a>

```go
func ResetValueType()
```

##### `ResetVersion` <a name="ResetVersion" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetVersion"></a>

```go
func ResetVersion()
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

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/datacfncompatssmparameterlistvalue"

datacfncompatssmparameterlistvalue.DataCfncompatSsmParameterListValue_IsConstruct(x interface{}) *bool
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

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/datacfncompatssmparameterlistvalue"

datacfncompatssmparameterlistvalue.DataCfncompatSsmParameterListValue_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformDataSource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/datacfncompatssmparameterlistvalue"

datacfncompatssmparameterlistvalue.DataCfncompatSsmParameterListValue_IsTerraformDataSource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformDataSource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/datacfncompatssmparameterlistvalue"

datacfncompatssmparameterlistvalue.DataCfncompatSsmParameterListValue_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a DataCfncompatSsmParameterListValue resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the DataCfncompatSsmParameterListValue to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing DataCfncompatSsmParameterListValue that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the DataCfncompatSsmParameterListValue to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.arn">Arn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.lastModifiedDate">LastModifiedDate</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.rawValue">RawValue</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.resolvedVersion">ResolvedVersion</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.type">Type</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.values">Values</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedPatternInput">AllowedPatternInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedValuesInput">AllowedValuesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.labelInput">LabelInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.validateInput">ValidateInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.valueTypeInput">ValueTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.versionInput">VersionInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedPattern">AllowedPattern</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedValues">AllowedValues</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.label">Label</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.validate">Validate</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.valueType">ValueType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.version">Version</a></code> | <code>*f64</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.arn"></a>

```go
func Arn() *string
```

- *Type:* *string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `LastModifiedDate`<sup>Required</sup> <a name="LastModifiedDate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.lastModifiedDate"></a>

```go
func LastModifiedDate() *string
```

- *Type:* *string

---

##### `RawValue`<sup>Required</sup> <a name="RawValue" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.rawValue"></a>

```go
func RawValue() *string
```

- *Type:* *string

---

##### `ResolvedVersion`<sup>Required</sup> <a name="ResolvedVersion" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.resolvedVersion"></a>

```go
func ResolvedVersion() *f64
```

- *Type:* *f64

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.type"></a>

```go
func Type() *string
```

- *Type:* *string

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.values"></a>

```go
func Values() *[]*string
```

- *Type:* *[]*string

---

##### `AllowedPatternInput`<sup>Optional</sup> <a name="AllowedPatternInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedPatternInput"></a>

```go
func AllowedPatternInput() *string
```

- *Type:* *string

---

##### `AllowedValuesInput`<sup>Optional</sup> <a name="AllowedValuesInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedValuesInput"></a>

```go
func AllowedValuesInput() *[]*string
```

- *Type:* *[]*string

---

##### `LabelInput`<sup>Optional</sup> <a name="LabelInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.labelInput"></a>

```go
func LabelInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `ValidateInput`<sup>Optional</sup> <a name="ValidateInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.validateInput"></a>

```go
func ValidateInput() interface{}
```

- *Type:* interface{}

---

##### `ValueTypeInput`<sup>Optional</sup> <a name="ValueTypeInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.valueTypeInput"></a>

```go
func ValueTypeInput() *string
```

- *Type:* *string

---

##### `VersionInput`<sup>Optional</sup> <a name="VersionInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.versionInput"></a>

```go
func VersionInput() *f64
```

- *Type:* *f64

---

##### `AllowedPattern`<sup>Required</sup> <a name="AllowedPattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedPattern"></a>

```go
func AllowedPattern() *string
```

- *Type:* *string

---

##### `AllowedValues`<sup>Required</sup> <a name="AllowedValues" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedValues"></a>

```go
func AllowedValues() *[]*string
```

- *Type:* *[]*string

---

##### `Label`<sup>Required</sup> <a name="Label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.label"></a>

```go
func Label() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Validate`<sup>Required</sup> <a name="Validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.validate"></a>

```go
func Validate() interface{}
```

- *Type:* interface{}

---

##### `ValueType`<sup>Required</sup> <a name="ValueType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.valueType"></a>

```go
func ValueType() *string
```

- *Type:* *string

---

##### `Version`<sup>Required</sup> <a name="Version" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.version"></a>

```go
func Version() *f64
```

- *Type:* *f64

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### DataCfncompatSsmParameterListValueConfig <a name="DataCfncompatSsmParameterListValueConfig" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/datacfncompatssmparameterlistvalue"

&datacfncompatssmparameterlistvalue.DataCfncompatSsmParameterListValueConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Name: *string,
	AllowedPattern: *string,
	AllowedValues: *[]*string,
	Label: *string,
	Validate: interface{},
	ValueType: *string,
	Version: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.name">Name</a></code> | <code>*string</code> | The Systems Manager parameter name, or its full ARN. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.allowedPattern">AllowedPattern</a></code> | <code>*string</code> | A regular expression **every element** must match in full. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.allowedValues">AllowedValues</a></code> | <code>*[]*string</code> | The exact set of values **every element** may take. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.label">Label</a></code> | <code>*string</code> | Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.validate">Validate</a></code> | <code>interface{}</code> | Whether an AWS-specific `value_type` also checks that every element **exists** in this account and region, as CloudFormation does. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.valueType">ValueType</a></code> | <code>*string</code> | The CloudFormation **inner type** of `AWS::SSM::Parameter::Value<...>`, which decides how each element of the resolved list is validated. Defaults to `List<String>`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.version">Version</a></code> | <code>*f64</code> | Pin the read to a specific parameter version. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

The Systems Manager parameter name, or its full ARN.

A parameter shared from another AWS account must be given as its full ARN. Names are case-sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#name | DataCfncompatSsmParameterListValue#name}

---

##### `AllowedPattern`<sup>Optional</sup> <a name="AllowedPattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.allowedPattern"></a>

```go
AllowedPattern *string
```

- *Type:* *string

A regular expression **every element** must match in full.

~> A **cfncompat extension, not a polyfill.** CloudFormation's `AllowedPattern` on an SSM-typed `Parameter` validates the parameter **name**, not the resolved value (T2); it has no custom-regex validation of resolved SSM values at all. A synthesis backend must not map a `CfnParameter`'s constraints onto this argument.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#allowed_pattern | DataCfncompatSsmParameterListValue#allowed_pattern}

---

##### `AllowedValues`<sup>Optional</sup> <a name="AllowedValues" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.allowedValues"></a>

```go
AllowedValues *[]*string
```

- *Type:* *[]*string

The exact set of values **every element** may take.

~> A **cfncompat extension, not a polyfill**, for the same reason as `allowed_pattern` (T2).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#allowed_values | DataCfncompatSsmParameterListValue#allowed_values}

---

##### `Label`<sup>Optional</sup> <a name="Label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.label"></a>

```go
Label *string
```

- *Type:* *string

Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`.

~> A **cfncompat extension, not a polyfill**: CloudFormation supports Systems Manager labels nowhere -- neither in a dynamic reference (T6d) nor behind a typed parameter (T1c). A synthesis backend translating CloudFormation input must never emit it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#label | DataCfncompatSsmParameterListValue#label}

---

##### `Validate`<sup>Optional</sup> <a name="Validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.validate"></a>

```go
Validate interface{}
```

- *Type:* interface{}

Whether an AWS-specific `value_type` also checks that every element **exists** in this account and region, as CloudFormation does.

Defaults to `true`. The check is one batched API call for the whole list (`route53:GetHostedZone` excepted -- Route 53 has no batch read, so that one costs a call per distinct id).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#validate | DataCfncompatSsmParameterListValue#validate}

---

##### `ValueType`<sup>Optional</sup> <a name="ValueType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.valueType"></a>

```go
ValueType *string
```

- *Type:* *string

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

```go
Version *f64
```

- *Type:* *f64

Pin the read to a specific parameter version.

Mutually exclusive with `label`. Unset means the latest version at read time.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#version | DataCfncompatSsmParameterListValue#version}

---



