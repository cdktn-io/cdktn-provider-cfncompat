# `waitConditionHandle` Submodule <a name="`waitConditionHandle` Submodule" id="@cdktn/provider-cfncompat.waitConditionHandle"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### WaitConditionHandle <a name="WaitConditionHandle" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle | cfncompat_wait_condition_handle}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/waitconditionhandle"

waitconditionhandle.NewWaitConditionHandle(scope Construct, id *string, config WaitConditionHandleConfig) WaitConditionHandle
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig">WaitConditionHandleConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Optional</sup> <a name="config" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig">WaitConditionHandleConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.resetBucket">ResetBucket</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.resetExpiresIn">ResetExpiresIn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.resetGeneration">ResetGeneration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.resetKeyPrefix">ResetKeyPrefix</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `ResetBucket` <a name="ResetBucket" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.resetBucket"></a>

```go
func ResetBucket()
```

##### `ResetExpiresIn` <a name="ResetExpiresIn" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.resetExpiresIn"></a>

```go
func ResetExpiresIn()
```

##### `ResetGeneration` <a name="ResetGeneration" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.resetGeneration"></a>

```go
func ResetGeneration()
```

##### `ResetKeyPrefix` <a name="ResetKeyPrefix" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.resetKeyPrefix"></a>

```go
func ResetKeyPrefix()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a WaitConditionHandle resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/waitconditionhandle"

waitconditionhandle.WaitConditionHandle_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/waitconditionhandle"

waitconditionhandle.WaitConditionHandle_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/waitconditionhandle"

waitconditionhandle.WaitConditionHandle_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/waitconditionhandle"

waitconditionhandle.WaitConditionHandle_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a WaitConditionHandle resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the WaitConditionHandle to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing WaitConditionHandle that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the WaitConditionHandle to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.expiresAt">ExpiresAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.url">Url</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.bucketInput">BucketInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.expiresInInput">ExpiresInInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.generationInput">GenerationInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.keyPrefixInput">KeyPrefixInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.bucket">Bucket</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.expiresIn">ExpiresIn</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.generation">Generation</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.keyPrefix">KeyPrefix</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `ExpiresAt`<sup>Required</sup> <a name="ExpiresAt" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.expiresAt"></a>

```go
func ExpiresAt() *string
```

- *Type:* *string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `Url`<sup>Required</sup> <a name="Url" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.url"></a>

```go
func Url() *string
```

- *Type:* *string

---

##### `BucketInput`<sup>Optional</sup> <a name="BucketInput" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.bucketInput"></a>

```go
func BucketInput() *string
```

- *Type:* *string

---

##### `ExpiresInInput`<sup>Optional</sup> <a name="ExpiresInInput" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.expiresInInput"></a>

```go
func ExpiresInInput() *f64
```

- *Type:* *f64

---

##### `GenerationInput`<sup>Optional</sup> <a name="GenerationInput" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.generationInput"></a>

```go
func GenerationInput() *string
```

- *Type:* *string

---

##### `KeyPrefixInput`<sup>Optional</sup> <a name="KeyPrefixInput" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.keyPrefixInput"></a>

```go
func KeyPrefixInput() *string
```

- *Type:* *string

---

##### `Bucket`<sup>Required</sup> <a name="Bucket" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.bucket"></a>

```go
func Bucket() *string
```

- *Type:* *string

---

##### `ExpiresIn`<sup>Required</sup> <a name="ExpiresIn" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.expiresIn"></a>

```go
func ExpiresIn() *f64
```

- *Type:* *f64

---

##### `Generation`<sup>Required</sup> <a name="Generation" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.generation"></a>

```go
func Generation() *string
```

- *Type:* *string

---

##### `KeyPrefix`<sup>Required</sup> <a name="KeyPrefix" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.keyPrefix"></a>

```go
func KeyPrefix() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandle.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### WaitConditionHandleConfig <a name="WaitConditionHandleConfig" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/waitconditionhandle"

&waitconditionhandle.WaitConditionHandleConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Bucket: *string,
	ExpiresIn: *f64,
	Generation: *string,
	KeyPrefix: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.bucket">Bucket</a></code> | <code>*string</code> | Versioned S3 bucket for the signals. Defaults to the provider's `signal_bucket`. Changing it replaces the handle. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.expiresIn">ExpiresIn</a></code> | <code>*f64</code> | Requested URL lifetime in seconds, 1-604800 (7 days, the SigV4 maximum, and the default). Changing it replaces the handle. |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.generation">Generation</a></code> | <code>*string</code> | Any string; |
| <code><a href="#@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.keyPrefix">KeyPrefix</a></code> | <code>*string</code> | Prefix for the key, which is `<key_prefix>cfncompat/signals/<uuid>/until-<expires_at>` (`expires_at` as `20060102T150405Z`). Changing it replaces the handle. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Bucket`<sup>Optional</sup> <a name="Bucket" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.bucket"></a>

```go
Bucket *string
```

- *Type:* *string

Versioned S3 bucket for the signals. Defaults to the provider's `signal_bucket`. Changing it replaces the handle.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle#bucket | WaitConditionHandle#bucket}

---

##### `ExpiresIn`<sup>Optional</sup> <a name="ExpiresIn" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.expiresIn"></a>

```go
ExpiresIn *f64
```

- *Type:* *f64

Requested URL lifetime in seconds, 1-604800 (7 days, the SigV4 maximum, and the default). Changing it replaces the handle.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle#expires_in | WaitConditionHandle#expires_in}

---

##### `Generation`<sup>Optional</sup> <a name="Generation" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.generation"></a>

```go
Generation *string
```

- *Type:* *string

Any string;

a change replaces the handle and so mints a new URL. Set it to a hash of the target's create-only properties so that a target replacement also renews its handle.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle#generation | WaitConditionHandle#generation}

---

##### `KeyPrefix`<sup>Optional</sup> <a name="KeyPrefix" id="@cdktn/provider-cfncompat.waitConditionHandle.WaitConditionHandleConfig.property.keyPrefix"></a>

```go
KeyPrefix *string
```

- *Type:* *string

Prefix for the key, which is `<key_prefix>cfncompat/signals/<uuid>/until-<expires_at>` (`expires_at` as `20060102T150405Z`). Changing it replaces the handle.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/wait_condition_handle#key_prefix | WaitConditionHandle#key_prefix}

---



