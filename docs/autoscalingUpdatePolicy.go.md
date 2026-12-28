# `autoscalingUpdatePolicy` Submodule <a name="`autoscalingUpdatePolicy` Submodule" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AutoscalingUpdatePolicy <a name="AutoscalingUpdatePolicy" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy | cfncompat_autoscaling_update_policy}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/autoscalingupdatepolicy"

autoscalingupdatepolicy.NewAutoscalingUpdatePolicy(scope Construct, id *string, config AutoscalingUpdatePolicyConfig) AutoscalingUpdatePolicy
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig">AutoscalingUpdatePolicyConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig">AutoscalingUpdatePolicyConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putInstanceRefresh">PutInstanceRefresh</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putLaunchTemplate">PutLaunchTemplate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putRollingUpdate">PutRollingUpdate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetInstanceRefresh">ResetInstanceRefresh</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetLaunchTemplate">ResetLaunchTemplate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetMixedInstancesPolicyJson">ResetMixedInstancesPolicyJson</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetRollingUpdate">ResetRollingUpdate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetTimeout">ResetTimeout</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutInstanceRefresh` <a name="PutInstanceRefresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putInstanceRefresh"></a>

```go
func PutInstanceRefresh(value AutoscalingUpdatePolicyInstanceRefresh)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putInstanceRefresh.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a>

---

##### `PutLaunchTemplate` <a name="PutLaunchTemplate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putLaunchTemplate"></a>

```go
func PutLaunchTemplate(value AutoscalingUpdatePolicyLaunchTemplate)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putLaunchTemplate.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a>

---

##### `PutRollingUpdate` <a name="PutRollingUpdate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putRollingUpdate"></a>

```go
func PutRollingUpdate(value AutoscalingUpdatePolicyRollingUpdate)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putRollingUpdate.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a>

---

##### `ResetInstanceRefresh` <a name="ResetInstanceRefresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetInstanceRefresh"></a>

```go
func ResetInstanceRefresh()
```

##### `ResetLaunchTemplate` <a name="ResetLaunchTemplate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetLaunchTemplate"></a>

```go
func ResetLaunchTemplate()
```

##### `ResetMixedInstancesPolicyJson` <a name="ResetMixedInstancesPolicyJson" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetMixedInstancesPolicyJson"></a>

```go
func ResetMixedInstancesPolicyJson()
```

##### `ResetRollingUpdate` <a name="ResetRollingUpdate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetRollingUpdate"></a>

```go
func ResetRollingUpdate()
```

##### `ResetTimeout` <a name="ResetTimeout" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetTimeout"></a>

```go
func ResetTimeout()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a AutoscalingUpdatePolicy resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/autoscalingupdatepolicy"

autoscalingupdatepolicy.AutoscalingUpdatePolicy_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/autoscalingupdatepolicy"

autoscalingupdatepolicy.AutoscalingUpdatePolicy_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/autoscalingupdatepolicy"

autoscalingupdatepolicy.AutoscalingUpdatePolicy_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/autoscalingupdatepolicy"

autoscalingupdatepolicy.AutoscalingUpdatePolicy_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a AutoscalingUpdatePolicy resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the AutoscalingUpdatePolicy to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing AutoscalingUpdatePolicy that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the AutoscalingUpdatePolicy to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.instanceRefresh">InstanceRefresh</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference">AutoscalingUpdatePolicyInstanceRefreshOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastInstanceRefreshId">LastInstanceRefreshId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastStatus">LastStatus</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastStatusReason">LastStatusReason</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.launchTemplate">LaunchTemplate</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference">AutoscalingUpdatePolicyLaunchTemplateOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.rollingUpdate">RollingUpdate</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference">AutoscalingUpdatePolicyRollingUpdateOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.autoScalingGroupNameInput">AutoScalingGroupNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.instanceRefreshInput">InstanceRefreshInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.launchTemplateInput">LaunchTemplateInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.mixedInstancesPolicyJsonInput">MixedInstancesPolicyJsonInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.rollingUpdateInput">RollingUpdateInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.timeoutInput">TimeoutInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.triggersInput">TriggersInput</a></code> | <code>*map[string]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.autoScalingGroupName">AutoScalingGroupName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.mixedInstancesPolicyJson">MixedInstancesPolicyJson</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.timeout">Timeout</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.triggers">Triggers</a></code> | <code>*map[string]*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `InstanceRefresh`<sup>Required</sup> <a name="InstanceRefresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.instanceRefresh"></a>

```go
func InstanceRefresh() AutoscalingUpdatePolicyInstanceRefreshOutputReference
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference">AutoscalingUpdatePolicyInstanceRefreshOutputReference</a>

---

##### `LastInstanceRefreshId`<sup>Required</sup> <a name="LastInstanceRefreshId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastInstanceRefreshId"></a>

```go
func LastInstanceRefreshId() *string
```

- *Type:* *string

---

##### `LastStatus`<sup>Required</sup> <a name="LastStatus" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastStatus"></a>

```go
func LastStatus() *string
```

- *Type:* *string

---

##### `LastStatusReason`<sup>Required</sup> <a name="LastStatusReason" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastStatusReason"></a>

```go
func LastStatusReason() *string
```

- *Type:* *string

---

##### `LaunchTemplate`<sup>Required</sup> <a name="LaunchTemplate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.launchTemplate"></a>

```go
func LaunchTemplate() AutoscalingUpdatePolicyLaunchTemplateOutputReference
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference">AutoscalingUpdatePolicyLaunchTemplateOutputReference</a>

---

##### `RollingUpdate`<sup>Required</sup> <a name="RollingUpdate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.rollingUpdate"></a>

```go
func RollingUpdate() AutoscalingUpdatePolicyRollingUpdateOutputReference
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference">AutoscalingUpdatePolicyRollingUpdateOutputReference</a>

---

##### `AutoScalingGroupNameInput`<sup>Optional</sup> <a name="AutoScalingGroupNameInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.autoScalingGroupNameInput"></a>

```go
func AutoScalingGroupNameInput() *string
```

- *Type:* *string

---

##### `InstanceRefreshInput`<sup>Optional</sup> <a name="InstanceRefreshInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.instanceRefreshInput"></a>

```go
func InstanceRefreshInput() interface{}
```

- *Type:* interface{}

---

##### `LaunchTemplateInput`<sup>Optional</sup> <a name="LaunchTemplateInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.launchTemplateInput"></a>

```go
func LaunchTemplateInput() interface{}
```

- *Type:* interface{}

---

##### `MixedInstancesPolicyJsonInput`<sup>Optional</sup> <a name="MixedInstancesPolicyJsonInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.mixedInstancesPolicyJsonInput"></a>

```go
func MixedInstancesPolicyJsonInput() *string
```

- *Type:* *string

---

##### `RollingUpdateInput`<sup>Optional</sup> <a name="RollingUpdateInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.rollingUpdateInput"></a>

```go
func RollingUpdateInput() interface{}
```

- *Type:* interface{}

---

##### `TimeoutInput`<sup>Optional</sup> <a name="TimeoutInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.timeoutInput"></a>

```go
func TimeoutInput() *f64
```

- *Type:* *f64

---

##### `TriggersInput`<sup>Optional</sup> <a name="TriggersInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.triggersInput"></a>

```go
func TriggersInput() *map[string]*string
```

- *Type:* *map[string]*string

---

##### `AutoScalingGroupName`<sup>Required</sup> <a name="AutoScalingGroupName" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.autoScalingGroupName"></a>

```go
func AutoScalingGroupName() *string
```

- *Type:* *string

---

##### `MixedInstancesPolicyJson`<sup>Required</sup> <a name="MixedInstancesPolicyJson" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.mixedInstancesPolicyJson"></a>

```go
func MixedInstancesPolicyJson() *string
```

- *Type:* *string

---

##### `Timeout`<sup>Required</sup> <a name="Timeout" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.timeout"></a>

```go
func Timeout() *f64
```

- *Type:* *f64

---

##### `Triggers`<sup>Required</sup> <a name="Triggers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.triggers"></a>

```go
func Triggers() *map[string]*string
```

- *Type:* *map[string]*string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### AutoscalingUpdatePolicyConfig <a name="AutoscalingUpdatePolicyConfig" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/autoscalingupdatepolicy"

&autoscalingupdatepolicy.AutoscalingUpdatePolicyConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	AutoScalingGroupName: *string,
	Triggers: *map[string]*string,
	InstanceRefresh: github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh,
	LaunchTemplate: github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate,
	MixedInstancesPolicyJson: *string,
	RollingUpdate: github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate,
	Timeout: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.autoScalingGroupName">AutoScalingGroupName</a></code> | <code>*string</code> | Name of the Auto Scaling group to roll. Changing it replaces this resource (no roll). |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.triggers">Triggers</a></code> | <code>*map[string]*string</code> | The CloudFormation roll-trigger properties of the group rendered as strings (for RollingUpdate: launch configuration, launch template, subnets, placement group; |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.instanceRefresh">InstanceRefresh</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a></code> | CloudFormation `AutoScalingInstanceRefresh`, passed through with CloudFormation's defaults sent explicitly (they differ from the API's). |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.launchTemplate">LaunchTemplate</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a></code> | The launch template the group should run, passed as the refresh's desired configuration. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.mixedInstancesPolicyJson">MixedInstancesPolicyJson</a></code> | <code>*string</code> | The group's `MixedInstancesPolicy` in CloudFormation's shape, as JSON (`jsonencode`), passed as the refresh's desired configuration. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.rollingUpdate">RollingUpdate</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a></code> | CloudFormation `AutoScalingRollingUpdate`, translated at apply time into instance refresh preferences against the group's live desired capacity. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.timeout">Timeout</a></code> | <code>*f64</code> | Seconds to wait for the refresh, 1-129600. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `AutoScalingGroupName`<sup>Required</sup> <a name="AutoScalingGroupName" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.autoScalingGroupName"></a>

```go
AutoScalingGroupName *string
```

- *Type:* *string

Name of the Auto Scaling group to roll. Changing it replaces this resource (no roll).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#auto_scaling_group_name | AutoscalingUpdatePolicy#auto_scaling_group_name}

---

##### `Triggers`<sup>Required</sup> <a name="Triggers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.triggers"></a>

```go
Triggers *map[string]*string
```

- *Type:* *map[string]*string

The CloudFormation roll-trigger properties of the group rendered as strings (for RollingUpdate: launch configuration, launch template, subnets, placement group;

for InstanceRefresh also the mixed instances policy and availability zones). A change in any value rolls the group. With `rolling_update`, skip matching is used only when `launch_template` is the sole changed key: any other changed key replaces every instance, as CloudFormation does.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#triggers | AutoscalingUpdatePolicy#triggers}

---

##### `InstanceRefresh`<sup>Optional</sup> <a name="InstanceRefresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.instanceRefresh"></a>

```go
InstanceRefresh AutoscalingUpdatePolicyInstanceRefresh
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a>

CloudFormation `AutoScalingInstanceRefresh`, passed through with CloudFormation's defaults sent explicitly (they differ from the API's).

Exactly one of `rolling_update` and `instance_refresh`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#instance_refresh | AutoscalingUpdatePolicy#instance_refresh}

---

##### `LaunchTemplate`<sup>Optional</sup> <a name="LaunchTemplate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.launchTemplate"></a>

```go
LaunchTemplate AutoscalingUpdatePolicyLaunchTemplate
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a>

The launch template the group should run, passed as the refresh's desired configuration.

Exactly one of `launch_template_id` and `launch_template_name`. Conflicts with `mixed_instances_policy_json`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#launch_template | AutoscalingUpdatePolicy#launch_template}

---

##### `MixedInstancesPolicyJson`<sup>Optional</sup> <a name="MixedInstancesPolicyJson" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.mixedInstancesPolicyJson"></a>

```go
MixedInstancesPolicyJson *string
```

- *Type:* *string

The group's `MixedInstancesPolicy` in CloudFormation's shape, as JSON (`jsonencode`), passed as the refresh's desired configuration.

Launch template versions in it follow the same rules as `launch_template.version`. Conflicts with `launch_template`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#mixed_instances_policy_json | AutoscalingUpdatePolicy#mixed_instances_policy_json}

---

##### `RollingUpdate`<sup>Optional</sup> <a name="RollingUpdate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.rollingUpdate"></a>

```go
RollingUpdate AutoscalingUpdatePolicyRollingUpdate
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a>

CloudFormation `AutoScalingRollingUpdate`, translated at apply time into instance refresh preferences against the group's live desired capacity.

Exactly one of `rolling_update` and `instance_refresh`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#rolling_update | AutoscalingUpdatePolicy#rolling_update}

---

##### `Timeout`<sup>Optional</sup> <a name="Timeout" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.timeout"></a>

```go
Timeout *f64
```

- *Type:* *f64

Seconds to wait for the refresh, 1-129600.

Defaults to 129600 (36 hours, CloudFormation's bound). On expiry the refresh is rolled back (or cancelled) and the apply fails.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#timeout | AutoscalingUpdatePolicy#timeout}

---

### AutoscalingUpdatePolicyInstanceRefresh <a name="AutoscalingUpdatePolicyInstanceRefresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/autoscalingupdatepolicy"

&autoscalingupdatepolicy.AutoscalingUpdatePolicyInstanceRefresh {
	Preferences: github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences,
	Strategy: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh.property.preferences">Preferences</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a></code> | Refresh preferences, CloudFormation field names. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh.property.strategy">Strategy</a></code> | <code>*string</code> | `Rolling` (default) or `ReplaceRootVolume`. |

---

##### `Preferences`<sup>Optional</sup> <a name="Preferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh.property.preferences"></a>

```go
Preferences AutoscalingUpdatePolicyInstanceRefreshPreferences
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a>

Refresh preferences, CloudFormation field names.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#preferences | AutoscalingUpdatePolicy#preferences}

---

##### `Strategy`<sup>Optional</sup> <a name="Strategy" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh.property.strategy"></a>

```go
Strategy *string
```

- *Type:* *string

`Rolling` (default) or `ReplaceRootVolume`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#strategy | AutoscalingUpdatePolicy#strategy}

---

### AutoscalingUpdatePolicyInstanceRefreshPreferences <a name="AutoscalingUpdatePolicyInstanceRefreshPreferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/autoscalingupdatepolicy"

&autoscalingupdatepolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences {
	AlarmSpecification: github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification,
	BakeTime: *f64,
	CheckpointDelay: *f64,
	CheckpointPercentages: *[]*f64,
	InstanceWarmup: *f64,
	MaxHealthyPercentage: *f64,
	MinHealthyPercentage: *f64,
	ScaleInProtectedInstances: *string,
	SkipMatching: interface{},
	StandbyInstances: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.alarmSpecification">AlarmSpecification</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a></code> | CloudWatch alarms that fail the refresh (and so roll it back) when they go into ALARM. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.bakeTime">BakeTime</a></code> | <code>*f64</code> | Seconds. Defaults to 0. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.checkpointDelay">CheckpointDelay</a></code> | <code>*f64</code> | Seconds; requires `checkpoint_percentages`. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.checkpointPercentages">CheckpointPercentages</a></code> | <code>*[]*f64</code> | Strictly ascending, 1-100. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.instanceWarmup">InstanceWarmup</a></code> | <code>*f64</code> | Seconds. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.maxHealthyPercentage">MaxHealthyPercentage</a></code> | <code>*f64</code> | 100-200, at most 100 above `min_healthy_percentage`, which it requires. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.minHealthyPercentage">MinHealthyPercentage</a></code> | <code>*f64</code> | 0-100. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.scaleInProtectedInstances">ScaleInProtectedInstances</a></code> | <code>*string</code> | `Refresh`, `Ignore` or `Wait`. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.skipMatching">SkipMatching</a></code> | <code>interface{}</code> | Defaults to `true` (CloudFormation's default; the API's is `false`). |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.standbyInstances">StandbyInstances</a></code> | <code>*string</code> | `Terminate`, `Ignore` or `Wait`. |

---

##### `AlarmSpecification`<sup>Optional</sup> <a name="AlarmSpecification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.alarmSpecification"></a>

```go
AlarmSpecification AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a>

CloudWatch alarms that fail the refresh (and so roll it back) when they go into ALARM.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#alarm_specification | AutoscalingUpdatePolicy#alarm_specification}

---

##### `BakeTime`<sup>Optional</sup> <a name="BakeTime" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.bakeTime"></a>

```go
BakeTime *f64
```

- *Type:* *f64

Seconds. Defaults to 0.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#bake_time | AutoscalingUpdatePolicy#bake_time}

---

##### `CheckpointDelay`<sup>Optional</sup> <a name="CheckpointDelay" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.checkpointDelay"></a>

```go
CheckpointDelay *f64
```

- *Type:* *f64

Seconds; requires `checkpoint_percentages`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#checkpoint_delay | AutoscalingUpdatePolicy#checkpoint_delay}

---

##### `CheckpointPercentages`<sup>Optional</sup> <a name="CheckpointPercentages" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.checkpointPercentages"></a>

```go
CheckpointPercentages *[]*f64
```

- *Type:* *[]*f64

Strictly ascending, 1-100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#checkpoint_percentages | AutoscalingUpdatePolicy#checkpoint_percentages}

---

##### `InstanceWarmup`<sup>Optional</sup> <a name="InstanceWarmup" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.instanceWarmup"></a>

```go
InstanceWarmup *f64
```

- *Type:* *f64

Seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#instance_warmup | AutoscalingUpdatePolicy#instance_warmup}

---

##### `MaxHealthyPercentage`<sup>Optional</sup> <a name="MaxHealthyPercentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.maxHealthyPercentage"></a>

```go
MaxHealthyPercentage *f64
```

- *Type:* *f64

100-200, at most 100 above `min_healthy_percentage`, which it requires.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#max_healthy_percentage | AutoscalingUpdatePolicy#max_healthy_percentage}

---

##### `MinHealthyPercentage`<sup>Optional</sup> <a name="MinHealthyPercentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.minHealthyPercentage"></a>

```go
MinHealthyPercentage *f64
```

- *Type:* *f64

0-100.

When neither healthy percentage is set, both come from the group's instance maintenance policy, else 100/110 (`Rolling`) or 90/100 (`ReplaceRootVolume`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#min_healthy_percentage | AutoscalingUpdatePolicy#min_healthy_percentage}

---

##### `ScaleInProtectedInstances`<sup>Optional</sup> <a name="ScaleInProtectedInstances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.scaleInProtectedInstances"></a>

```go
ScaleInProtectedInstances *string
```

- *Type:* *string

`Refresh`, `Ignore` or `Wait`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#scale_in_protected_instances | AutoscalingUpdatePolicy#scale_in_protected_instances}

---

##### `SkipMatching`<sup>Optional</sup> <a name="SkipMatching" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.skipMatching"></a>

```go
SkipMatching interface{}
```

- *Type:* interface{}

Defaults to `true` (CloudFormation's default; the API's is `false`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#skip_matching | AutoscalingUpdatePolicy#skip_matching}

---

##### `StandbyInstances`<sup>Optional</sup> <a name="StandbyInstances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.standbyInstances"></a>

```go
StandbyInstances *string
```

- *Type:* *string

`Terminate`, `Ignore` or `Wait`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#standby_instances | AutoscalingUpdatePolicy#standby_instances}

---

### AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification <a name="AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/autoscalingupdatepolicy"

&autoscalingupdatepolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification {
	Alarms: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification.property.alarms">Alarms</a></code> | <code>*[]*string</code> | Alarm names, at most 10. |

---

##### `Alarms`<sup>Optional</sup> <a name="Alarms" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification.property.alarms"></a>

```go
Alarms *[]*string
```

- *Type:* *[]*string

Alarm names, at most 10.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#alarms | AutoscalingUpdatePolicy#alarms}

---

### AutoscalingUpdatePolicyLaunchTemplate <a name="AutoscalingUpdatePolicyLaunchTemplate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/autoscalingupdatepolicy"

&autoscalingupdatepolicy.AutoscalingUpdatePolicyLaunchTemplate {
	LaunchTemplateId: *string,
	LaunchTemplateName: *string,
	Version: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.launchTemplateId">LaunchTemplateId</a></code> | <code>*string</code> | Launch template id. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.launchTemplateName">LaunchTemplateName</a></code> | <code>*string</code> | Launch template name. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.version">Version</a></code> | <code>*string</code> | Version number. |

---

##### `LaunchTemplateId`<sup>Optional</sup> <a name="LaunchTemplateId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.launchTemplateId"></a>

```go
LaunchTemplateId *string
```

- *Type:* *string

Launch template id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#launch_template_id | AutoscalingUpdatePolicy#launch_template_id}

---

##### `LaunchTemplateName`<sup>Optional</sup> <a name="LaunchTemplateName" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.launchTemplateName"></a>

```go
LaunchTemplateName *string
```

- *Type:* *string

Launch template name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#launch_template_name | AutoscalingUpdatePolicy#launch_template_name}

---

##### `Version`<sup>Optional</sup> <a name="Version" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.version"></a>

```go
Version *string
```

- *Type:* *string

Version number.

Unset means the latest version number, resolved at apply time. `$Latest` and `$Default` are refused because Auto Scaling does not allow rollback with them.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#version | AutoscalingUpdatePolicy#version}

---

### AutoscalingUpdatePolicyRollingUpdate <a name="AutoscalingUpdatePolicyRollingUpdate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/autoscalingupdatepolicy"

&autoscalingupdatepolicy.AutoscalingUpdatePolicyRollingUpdate {
	MaxBatchSize: *f64,
	MinInstancesInService: *f64,
	PauseTime: *string,
	SuspendProcesses: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.maxBatchSize">MaxBatchSize</a></code> | <code>*f64</code> | `MaxBatchSize`: instances replaced at a time. Defaults to 1. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.minInstancesInService">MinInstancesInService</a></code> | <code>*f64</code> | `MinInstancesInService`: instances kept in service during the roll. Defaults to 0. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.pauseTime">PauseTime</a></code> | <code>*string</code> | `PauseTime`, ISO 8601 (`PT#H#M#S`, at most `PT1H`), sent as the refresh's instance warmup. Defaults to `PT0S`. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.suspendProcesses">SuspendProcesses</a></code> | <code>*[]*string</code> | `SuspendProcesses`: suspended for the roll and always resumed after it. |

---

##### `MaxBatchSize`<sup>Optional</sup> <a name="MaxBatchSize" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.maxBatchSize"></a>

```go
MaxBatchSize *f64
```

- *Type:* *f64

`MaxBatchSize`: instances replaced at a time. Defaults to 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#max_batch_size | AutoscalingUpdatePolicy#max_batch_size}

---

##### `MinInstancesInService`<sup>Optional</sup> <a name="MinInstancesInService" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.minInstancesInService"></a>

```go
MinInstancesInService *f64
```

- *Type:* *f64

`MinInstancesInService`: instances kept in service during the roll. Defaults to 0.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#min_instances_in_service | AutoscalingUpdatePolicy#min_instances_in_service}

---

##### `PauseTime`<sup>Optional</sup> <a name="PauseTime" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.pauseTime"></a>

```go
PauseTime *string
```

- *Type:* *string

`PauseTime`, ISO 8601 (`PT#H#M#S`, at most `PT1H`), sent as the refresh's instance warmup. Defaults to `PT0S`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#pause_time | AutoscalingUpdatePolicy#pause_time}

---

##### `SuspendProcesses`<sup>Optional</sup> <a name="SuspendProcesses" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.suspendProcesses"></a>

```go
SuspendProcesses *[]*string
```

- *Type:* *[]*string

`SuspendProcesses`: suspended for the roll and always resumed after it.

`Launch`, `Terminate` and `InstanceRefresh` are skipped because the refresh needs them, and processes already suspended on the group are left alone.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#suspend_processes | AutoscalingUpdatePolicy#suspend_processes}

---

## Classes <a name="Classes" id="Classes"></a>

### AutoscalingUpdatePolicyInstanceRefreshOutputReference <a name="AutoscalingUpdatePolicyInstanceRefreshOutputReference" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/autoscalingupdatepolicy"

autoscalingupdatepolicy.NewAutoscalingUpdatePolicyInstanceRefreshOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) AutoscalingUpdatePolicyInstanceRefreshOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences">PutPreferences</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resetPreferences">ResetPreferences</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resetStrategy">ResetStrategy</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutPreferences` <a name="PutPreferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences"></a>

```go
func PutPreferences(value AutoscalingUpdatePolicyInstanceRefreshPreferences)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a>

---

##### `ResetPreferences` <a name="ResetPreferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resetPreferences"></a>

```go
func ResetPreferences()
```

##### `ResetStrategy` <a name="ResetStrategy" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resetStrategy"></a>

```go
func ResetStrategy()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.preferences">Preferences</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference">AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.preferencesInput">PreferencesInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.strategyInput">StrategyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.strategy">Strategy</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Preferences`<sup>Required</sup> <a name="Preferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.preferences"></a>

```go
func Preferences() AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference">AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference</a>

---

##### `PreferencesInput`<sup>Optional</sup> <a name="PreferencesInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.preferencesInput"></a>

```go
func PreferencesInput() interface{}
```

- *Type:* interface{}

---

##### `StrategyInput`<sup>Optional</sup> <a name="StrategyInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.strategyInput"></a>

```go
func StrategyInput() *string
```

- *Type:* *string

---

##### `Strategy`<sup>Required</sup> <a name="Strategy" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.strategy"></a>

```go
func Strategy() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference <a name="AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/autoscalingupdatepolicy"

autoscalingupdatepolicy.NewAutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.resetAlarms">ResetAlarms</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAlarms` <a name="ResetAlarms" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.resetAlarms"></a>

```go
func ResetAlarms()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.alarmsInput">AlarmsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.alarms">Alarms</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AlarmsInput`<sup>Optional</sup> <a name="AlarmsInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.alarmsInput"></a>

```go
func AlarmsInput() *[]*string
```

- *Type:* *[]*string

---

##### `Alarms`<sup>Required</sup> <a name="Alarms" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.alarms"></a>

```go
func Alarms() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference <a name="AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/autoscalingupdatepolicy"

autoscalingupdatepolicy.NewAutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.putAlarmSpecification">PutAlarmSpecification</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetAlarmSpecification">ResetAlarmSpecification</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetBakeTime">ResetBakeTime</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetCheckpointDelay">ResetCheckpointDelay</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetCheckpointPercentages">ResetCheckpointPercentages</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetInstanceWarmup">ResetInstanceWarmup</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetMaxHealthyPercentage">ResetMaxHealthyPercentage</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetMinHealthyPercentage">ResetMinHealthyPercentage</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetScaleInProtectedInstances">ResetScaleInProtectedInstances</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetSkipMatching">ResetSkipMatching</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetStandbyInstances">ResetStandbyInstances</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAlarmSpecification` <a name="PutAlarmSpecification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.putAlarmSpecification"></a>

```go
func PutAlarmSpecification(value AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.putAlarmSpecification.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a>

---

##### `ResetAlarmSpecification` <a name="ResetAlarmSpecification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetAlarmSpecification"></a>

```go
func ResetAlarmSpecification()
```

##### `ResetBakeTime` <a name="ResetBakeTime" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetBakeTime"></a>

```go
func ResetBakeTime()
```

##### `ResetCheckpointDelay` <a name="ResetCheckpointDelay" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetCheckpointDelay"></a>

```go
func ResetCheckpointDelay()
```

##### `ResetCheckpointPercentages` <a name="ResetCheckpointPercentages" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetCheckpointPercentages"></a>

```go
func ResetCheckpointPercentages()
```

##### `ResetInstanceWarmup` <a name="ResetInstanceWarmup" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetInstanceWarmup"></a>

```go
func ResetInstanceWarmup()
```

##### `ResetMaxHealthyPercentage` <a name="ResetMaxHealthyPercentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetMaxHealthyPercentage"></a>

```go
func ResetMaxHealthyPercentage()
```

##### `ResetMinHealthyPercentage` <a name="ResetMinHealthyPercentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetMinHealthyPercentage"></a>

```go
func ResetMinHealthyPercentage()
```

##### `ResetScaleInProtectedInstances` <a name="ResetScaleInProtectedInstances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetScaleInProtectedInstances"></a>

```go
func ResetScaleInProtectedInstances()
```

##### `ResetSkipMatching` <a name="ResetSkipMatching" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetSkipMatching"></a>

```go
func ResetSkipMatching()
```

##### `ResetStandbyInstances` <a name="ResetStandbyInstances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetStandbyInstances"></a>

```go
func ResetStandbyInstances()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.alarmSpecification">AlarmSpecification</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.alarmSpecificationInput">AlarmSpecificationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.bakeTimeInput">BakeTimeInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointDelayInput">CheckpointDelayInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointPercentagesInput">CheckpointPercentagesInput</a></code> | <code>*[]*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.instanceWarmupInput">InstanceWarmupInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.maxHealthyPercentageInput">MaxHealthyPercentageInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.minHealthyPercentageInput">MinHealthyPercentageInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.scaleInProtectedInstancesInput">ScaleInProtectedInstancesInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.skipMatchingInput">SkipMatchingInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.standbyInstancesInput">StandbyInstancesInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.bakeTime">BakeTime</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointDelay">CheckpointDelay</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointPercentages">CheckpointPercentages</a></code> | <code>*[]*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.instanceWarmup">InstanceWarmup</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.maxHealthyPercentage">MaxHealthyPercentage</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.minHealthyPercentage">MinHealthyPercentage</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.scaleInProtectedInstances">ScaleInProtectedInstances</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.skipMatching">SkipMatching</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.standbyInstances">StandbyInstances</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AlarmSpecification`<sup>Required</sup> <a name="AlarmSpecification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.alarmSpecification"></a>

```go
func AlarmSpecification() AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference</a>

---

##### `AlarmSpecificationInput`<sup>Optional</sup> <a name="AlarmSpecificationInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.alarmSpecificationInput"></a>

```go
func AlarmSpecificationInput() interface{}
```

- *Type:* interface{}

---

##### `BakeTimeInput`<sup>Optional</sup> <a name="BakeTimeInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.bakeTimeInput"></a>

```go
func BakeTimeInput() *f64
```

- *Type:* *f64

---

##### `CheckpointDelayInput`<sup>Optional</sup> <a name="CheckpointDelayInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointDelayInput"></a>

```go
func CheckpointDelayInput() *f64
```

- *Type:* *f64

---

##### `CheckpointPercentagesInput`<sup>Optional</sup> <a name="CheckpointPercentagesInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointPercentagesInput"></a>

```go
func CheckpointPercentagesInput() *[]*f64
```

- *Type:* *[]*f64

---

##### `InstanceWarmupInput`<sup>Optional</sup> <a name="InstanceWarmupInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.instanceWarmupInput"></a>

```go
func InstanceWarmupInput() *f64
```

- *Type:* *f64

---

##### `MaxHealthyPercentageInput`<sup>Optional</sup> <a name="MaxHealthyPercentageInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.maxHealthyPercentageInput"></a>

```go
func MaxHealthyPercentageInput() *f64
```

- *Type:* *f64

---

##### `MinHealthyPercentageInput`<sup>Optional</sup> <a name="MinHealthyPercentageInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.minHealthyPercentageInput"></a>

```go
func MinHealthyPercentageInput() *f64
```

- *Type:* *f64

---

##### `ScaleInProtectedInstancesInput`<sup>Optional</sup> <a name="ScaleInProtectedInstancesInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.scaleInProtectedInstancesInput"></a>

```go
func ScaleInProtectedInstancesInput() *string
```

- *Type:* *string

---

##### `SkipMatchingInput`<sup>Optional</sup> <a name="SkipMatchingInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.skipMatchingInput"></a>

```go
func SkipMatchingInput() interface{}
```

- *Type:* interface{}

---

##### `StandbyInstancesInput`<sup>Optional</sup> <a name="StandbyInstancesInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.standbyInstancesInput"></a>

```go
func StandbyInstancesInput() *string
```

- *Type:* *string

---

##### `BakeTime`<sup>Required</sup> <a name="BakeTime" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.bakeTime"></a>

```go
func BakeTime() *f64
```

- *Type:* *f64

---

##### `CheckpointDelay`<sup>Required</sup> <a name="CheckpointDelay" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointDelay"></a>

```go
func CheckpointDelay() *f64
```

- *Type:* *f64

---

##### `CheckpointPercentages`<sup>Required</sup> <a name="CheckpointPercentages" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointPercentages"></a>

```go
func CheckpointPercentages() *[]*f64
```

- *Type:* *[]*f64

---

##### `InstanceWarmup`<sup>Required</sup> <a name="InstanceWarmup" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.instanceWarmup"></a>

```go
func InstanceWarmup() *f64
```

- *Type:* *f64

---

##### `MaxHealthyPercentage`<sup>Required</sup> <a name="MaxHealthyPercentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.maxHealthyPercentage"></a>

```go
func MaxHealthyPercentage() *f64
```

- *Type:* *f64

---

##### `MinHealthyPercentage`<sup>Required</sup> <a name="MinHealthyPercentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.minHealthyPercentage"></a>

```go
func MinHealthyPercentage() *f64
```

- *Type:* *f64

---

##### `ScaleInProtectedInstances`<sup>Required</sup> <a name="ScaleInProtectedInstances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.scaleInProtectedInstances"></a>

```go
func ScaleInProtectedInstances() *string
```

- *Type:* *string

---

##### `SkipMatching`<sup>Required</sup> <a name="SkipMatching" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.skipMatching"></a>

```go
func SkipMatching() interface{}
```

- *Type:* interface{}

---

##### `StandbyInstances`<sup>Required</sup> <a name="StandbyInstances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.standbyInstances"></a>

```go
func StandbyInstances() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### AutoscalingUpdatePolicyLaunchTemplateOutputReference <a name="AutoscalingUpdatePolicyLaunchTemplateOutputReference" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/autoscalingupdatepolicy"

autoscalingupdatepolicy.NewAutoscalingUpdatePolicyLaunchTemplateOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) AutoscalingUpdatePolicyLaunchTemplateOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetLaunchTemplateId">ResetLaunchTemplateId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetLaunchTemplateName">ResetLaunchTemplateName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetVersion">ResetVersion</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetLaunchTemplateId` <a name="ResetLaunchTemplateId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetLaunchTemplateId"></a>

```go
func ResetLaunchTemplateId()
```

##### `ResetLaunchTemplateName` <a name="ResetLaunchTemplateName" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetLaunchTemplateName"></a>

```go
func ResetLaunchTemplateName()
```

##### `ResetVersion` <a name="ResetVersion" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetVersion"></a>

```go
func ResetVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateIdInput">LaunchTemplateIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateNameInput">LaunchTemplateNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.versionInput">VersionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateId">LaunchTemplateId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateName">LaunchTemplateName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.version">Version</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `LaunchTemplateIdInput`<sup>Optional</sup> <a name="LaunchTemplateIdInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateIdInput"></a>

```go
func LaunchTemplateIdInput() *string
```

- *Type:* *string

---

##### `LaunchTemplateNameInput`<sup>Optional</sup> <a name="LaunchTemplateNameInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateNameInput"></a>

```go
func LaunchTemplateNameInput() *string
```

- *Type:* *string

---

##### `VersionInput`<sup>Optional</sup> <a name="VersionInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.versionInput"></a>

```go
func VersionInput() *string
```

- *Type:* *string

---

##### `LaunchTemplateId`<sup>Required</sup> <a name="LaunchTemplateId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateId"></a>

```go
func LaunchTemplateId() *string
```

- *Type:* *string

---

##### `LaunchTemplateName`<sup>Required</sup> <a name="LaunchTemplateName" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateName"></a>

```go
func LaunchTemplateName() *string
```

- *Type:* *string

---

##### `Version`<sup>Required</sup> <a name="Version" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.version"></a>

```go
func Version() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### AutoscalingUpdatePolicyRollingUpdateOutputReference <a name="AutoscalingUpdatePolicyRollingUpdateOutputReference" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cfncompat-go/cfncompat/v2/autoscalingupdatepolicy"

autoscalingupdatepolicy.NewAutoscalingUpdatePolicyRollingUpdateOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) AutoscalingUpdatePolicyRollingUpdateOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetMaxBatchSize">ResetMaxBatchSize</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetMinInstancesInService">ResetMinInstancesInService</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetPauseTime">ResetPauseTime</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetSuspendProcesses">ResetSuspendProcesses</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetMaxBatchSize` <a name="ResetMaxBatchSize" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetMaxBatchSize"></a>

```go
func ResetMaxBatchSize()
```

##### `ResetMinInstancesInService` <a name="ResetMinInstancesInService" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetMinInstancesInService"></a>

```go
func ResetMinInstancesInService()
```

##### `ResetPauseTime` <a name="ResetPauseTime" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetPauseTime"></a>

```go
func ResetPauseTime()
```

##### `ResetSuspendProcesses` <a name="ResetSuspendProcesses" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetSuspendProcesses"></a>

```go
func ResetSuspendProcesses()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.maxBatchSizeInput">MaxBatchSizeInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.minInstancesInServiceInput">MinInstancesInServiceInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.pauseTimeInput">PauseTimeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.suspendProcessesInput">SuspendProcessesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.maxBatchSize">MaxBatchSize</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.minInstancesInService">MinInstancesInService</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.pauseTime">PauseTime</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.suspendProcesses">SuspendProcesses</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `MaxBatchSizeInput`<sup>Optional</sup> <a name="MaxBatchSizeInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.maxBatchSizeInput"></a>

```go
func MaxBatchSizeInput() *f64
```

- *Type:* *f64

---

##### `MinInstancesInServiceInput`<sup>Optional</sup> <a name="MinInstancesInServiceInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.minInstancesInServiceInput"></a>

```go
func MinInstancesInServiceInput() *f64
```

- *Type:* *f64

---

##### `PauseTimeInput`<sup>Optional</sup> <a name="PauseTimeInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.pauseTimeInput"></a>

```go
func PauseTimeInput() *string
```

- *Type:* *string

---

##### `SuspendProcessesInput`<sup>Optional</sup> <a name="SuspendProcessesInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.suspendProcessesInput"></a>

```go
func SuspendProcessesInput() *[]*string
```

- *Type:* *[]*string

---

##### `MaxBatchSize`<sup>Required</sup> <a name="MaxBatchSize" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.maxBatchSize"></a>

```go
func MaxBatchSize() *f64
```

- *Type:* *f64

---

##### `MinInstancesInService`<sup>Required</sup> <a name="MinInstancesInService" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.minInstancesInService"></a>

```go
func MinInstancesInService() *f64
```

- *Type:* *f64

---

##### `PauseTime`<sup>Required</sup> <a name="PauseTime" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.pauseTime"></a>

```go
func PauseTime() *string
```

- *Type:* *string

---

##### `SuspendProcesses`<sup>Required</sup> <a name="SuspendProcesses" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.suspendProcesses"></a>

```go
func SuspendProcesses() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



