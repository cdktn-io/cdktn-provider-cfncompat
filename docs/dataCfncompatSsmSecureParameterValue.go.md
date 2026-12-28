# `dataCfncompatSsmSecureParameterValue` Submodule <a name="`dataCfncompatSsmSecureParameterValue` Submodule" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataCfncompatSsmSecureParameterValue <a name="DataCfncompatSsmSecureParameterValue" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value | cfncompat_ssm_secure_parameter_value}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/datacfncompatssmsecureparametervalue"

datacfncompatssmsecureparametervalue.NewDataCfncompatSsmSecureParameterValue(scope Construct, id *string, config DataCfncompatSsmSecureParameterValueConfig) DataCfncompatSsmSecureParameterValue
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig">DataCfncompatSsmSecureParameterValueConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.config"></a>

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

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `ResetLabel` <a name="ResetLabel" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetLabel"></a>

```go
func ResetLabel()
```

##### `ResetSuppressStateWarning` <a name="ResetSuppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetSuppressStateWarning"></a>

```go
func ResetSuppressStateWarning()
```

##### `ResetVersion` <a name="ResetVersion" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetVersion"></a>

```go
func ResetVersion()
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

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/datacfncompatssmsecureparametervalue"

datacfncompatssmsecureparametervalue.DataCfncompatSsmSecureParameterValue_IsConstruct(x interface{}) *bool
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

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/datacfncompatssmsecureparametervalue"

datacfncompatssmsecureparametervalue.DataCfncompatSsmSecureParameterValue_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformDataSource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/datacfncompatssmsecureparametervalue"

datacfncompatssmsecureparametervalue.DataCfncompatSsmSecureParameterValue_IsTerraformDataSource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformDataSource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/datacfncompatssmsecureparametervalue"

datacfncompatssmsecureparametervalue.DataCfncompatSsmSecureParameterValue_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a DataCfncompatSsmSecureParameterValue resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the DataCfncompatSsmSecureParameterValue to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing DataCfncompatSsmSecureParameterValue that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the DataCfncompatSsmSecureParameterValue to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.arn">Arn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.lastModifiedDate">LastModifiedDate</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.resolvedVersion">ResolvedVersion</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.type">Type</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.labelInput">LabelInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.suppressStateWarningInput">SuppressStateWarningInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.versionInput">VersionInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.label">Label</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.suppressStateWarning">SuppressStateWarning</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.version">Version</a></code> | <code>*f64</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.arn"></a>

```go
func Arn() *string
```

- *Type:* *string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `LastModifiedDate`<sup>Required</sup> <a name="LastModifiedDate" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.lastModifiedDate"></a>

```go
func LastModifiedDate() *string
```

- *Type:* *string

---

##### `ResolvedVersion`<sup>Required</sup> <a name="ResolvedVersion" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.resolvedVersion"></a>

```go
func ResolvedVersion() *f64
```

- *Type:* *f64

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.type"></a>

```go
func Type() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `LabelInput`<sup>Optional</sup> <a name="LabelInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.labelInput"></a>

```go
func LabelInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `SuppressStateWarningInput`<sup>Optional</sup> <a name="SuppressStateWarningInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.suppressStateWarningInput"></a>

```go
func SuppressStateWarningInput() interface{}
```

- *Type:* interface{}

---

##### `VersionInput`<sup>Optional</sup> <a name="VersionInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.versionInput"></a>

```go
func VersionInput() *f64
```

- *Type:* *f64

---

##### `Label`<sup>Required</sup> <a name="Label" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.label"></a>

```go
func Label() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `SuppressStateWarning`<sup>Required</sup> <a name="SuppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.suppressStateWarning"></a>

```go
func SuppressStateWarning() interface{}
```

- *Type:* interface{}

---

##### `Version`<sup>Required</sup> <a name="Version" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.version"></a>

```go
func Version() *f64
```

- *Type:* *f64

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### DataCfncompatSsmSecureParameterValueConfig <a name="DataCfncompatSsmSecureParameterValueConfig" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/datacfncompatssmsecureparametervalue"

&datacfncompatssmsecureparametervalue.DataCfncompatSsmSecureParameterValueConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Name: *string,
	Label: *string,
	SuppressStateWarning: interface{},
	Version: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.name">Name</a></code> | <code>*string</code> | The Systems Manager parameter name, or its full ARN. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.label">Label</a></code> | <code>*string</code> | Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.suppressStateWarning">SuppressStateWarning</a></code> | <code>interface{}</code> | Suppress the per-read warning that the decrypted value is stored in Terraform state. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.version">Version</a></code> | <code>*f64</code> | Pin the read to a specific parameter version, as the `version` segment of `{{resolve:ssm-secure:name:version}}` does. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

The Systems Manager parameter name, or its full ARN.

Names are case-sensitive. CloudFormation cannot read a secure string from another account or a public parameter; this data source is a superset there, because `GetParameter` is.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#name | DataCfncompatSsmSecureParameterValue#name}

---

##### `Label`<sup>Optional</sup> <a name="Label" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.label"></a>

```go
Label *string
```

- *Type:* *string

Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`.

~> A **cfncompat extension, not a polyfill**: a label in an `ssm-secure` reference is rejected by CloudFormation with *"Incorrect format is used in the following SSM reference"* (T8e). A synthesis backend must never emit it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#label | DataCfncompatSsmSecureParameterValue#label}

---

##### `SuppressStateWarning`<sup>Optional</sup> <a name="SuppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.suppressStateWarning"></a>

```go
SuppressStateWarning interface{}
```

- *Type:* interface{}

Suppress the per-read warning that the decrypted value is stored in Terraform state.

Defaults to `false`. Set it to `true` once the state-exposure trade-off has been consciously accepted (for example under OpenTofu state encryption), so the warning does not drown out real diagnostics on every plan.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#suppress_state_warning | DataCfncompatSsmSecureParameterValue#suppress_state_warning}

---

##### `Version`<sup>Optional</sup> <a name="Version" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.version"></a>

```go
Version *f64
```

- *Type:* *f64

Pin the read to a specific parameter version, as the `version` segment of `{{resolve:ssm-secure:name:version}}` does.

Mutually exclusive with `label`. Unset means the latest version at read time.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#version | DataCfncompatSsmSecureParameterValue#version}

---



