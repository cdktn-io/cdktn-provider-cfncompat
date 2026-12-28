# `autoscalingUpdatePolicy` Submodule <a name="`autoscalingUpdatePolicy` Submodule" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AutoscalingUpdatePolicy <a name="AutoscalingUpdatePolicy" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy | cfncompat_autoscaling_update_policy}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer"></a>

```typescript
import { autoscalingUpdatePolicy } from '@cdktn/provider-cfncompat'

new autoscalingUpdatePolicy.AutoscalingUpdatePolicy(scope: Construct, id: string, config: AutoscalingUpdatePolicyConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig">AutoscalingUpdatePolicyConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig">AutoscalingUpdatePolicyConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putInstanceRefresh">putInstanceRefresh</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putLaunchTemplate">putLaunchTemplate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putRollingUpdate">putRollingUpdate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetInstanceRefresh">resetInstanceRefresh</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetLaunchTemplate">resetLaunchTemplate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetMixedInstancesPolicyJson">resetMixedInstancesPolicyJson</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetRollingUpdate">resetRollingUpdate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetTimeout">resetTimeout</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putInstanceRefresh` <a name="putInstanceRefresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putInstanceRefresh"></a>

```typescript
public putInstanceRefresh(value: AutoscalingUpdatePolicyInstanceRefresh): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putInstanceRefresh.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a>

---

##### `putLaunchTemplate` <a name="putLaunchTemplate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putLaunchTemplate"></a>

```typescript
public putLaunchTemplate(value: AutoscalingUpdatePolicyLaunchTemplate): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putLaunchTemplate.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a>

---

##### `putRollingUpdate` <a name="putRollingUpdate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putRollingUpdate"></a>

```typescript
public putRollingUpdate(value: AutoscalingUpdatePolicyRollingUpdate): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.putRollingUpdate.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a>

---

##### `resetInstanceRefresh` <a name="resetInstanceRefresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetInstanceRefresh"></a>

```typescript
public resetInstanceRefresh(): void
```

##### `resetLaunchTemplate` <a name="resetLaunchTemplate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetLaunchTemplate"></a>

```typescript
public resetLaunchTemplate(): void
```

##### `resetMixedInstancesPolicyJson` <a name="resetMixedInstancesPolicyJson" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetMixedInstancesPolicyJson"></a>

```typescript
public resetMixedInstancesPolicyJson(): void
```

##### `resetRollingUpdate` <a name="resetRollingUpdate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetRollingUpdate"></a>

```typescript
public resetRollingUpdate(): void
```

##### `resetTimeout` <a name="resetTimeout" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.resetTimeout"></a>

```typescript
public resetTimeout(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a AutoscalingUpdatePolicy resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isConstruct"></a>

```typescript
import { autoscalingUpdatePolicy } from '@cdktn/provider-cfncompat'

autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isConstruct(x: any)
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

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformElement"></a>

```typescript
import { autoscalingUpdatePolicy } from '@cdktn/provider-cfncompat'

autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformResource"></a>

```typescript
import { autoscalingUpdatePolicy } from '@cdktn/provider-cfncompat'

autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport"></a>

```typescript
import { autoscalingUpdatePolicy } from '@cdktn/provider-cfncompat'

autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a AutoscalingUpdatePolicy resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the AutoscalingUpdatePolicy to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing AutoscalingUpdatePolicy that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the AutoscalingUpdatePolicy to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.instanceRefresh">instanceRefresh</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference">AutoscalingUpdatePolicyInstanceRefreshOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastInstanceRefreshId">lastInstanceRefreshId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastStatus">lastStatus</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastStatusReason">lastStatusReason</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.launchTemplate">launchTemplate</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference">AutoscalingUpdatePolicyLaunchTemplateOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.rollingUpdate">rollingUpdate</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference">AutoscalingUpdatePolicyRollingUpdateOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.autoScalingGroupNameInput">autoScalingGroupNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.instanceRefreshInput">instanceRefreshInput</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.launchTemplateInput">launchTemplateInput</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.mixedInstancesPolicyJsonInput">mixedInstancesPolicyJsonInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.rollingUpdateInput">rollingUpdateInput</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.timeoutInput">timeoutInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.triggersInput">triggersInput</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.autoScalingGroupName">autoScalingGroupName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.mixedInstancesPolicyJson">mixedInstancesPolicyJson</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.timeout">timeout</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.triggers">triggers</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `instanceRefresh`<sup>Required</sup> <a name="instanceRefresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.instanceRefresh"></a>

```typescript
public readonly instanceRefresh: AutoscalingUpdatePolicyInstanceRefreshOutputReference;
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference">AutoscalingUpdatePolicyInstanceRefreshOutputReference</a>

---

##### `lastInstanceRefreshId`<sup>Required</sup> <a name="lastInstanceRefreshId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastInstanceRefreshId"></a>

```typescript
public readonly lastInstanceRefreshId: string;
```

- *Type:* string

---

##### `lastStatus`<sup>Required</sup> <a name="lastStatus" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastStatus"></a>

```typescript
public readonly lastStatus: string;
```

- *Type:* string

---

##### `lastStatusReason`<sup>Required</sup> <a name="lastStatusReason" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.lastStatusReason"></a>

```typescript
public readonly lastStatusReason: string;
```

- *Type:* string

---

##### `launchTemplate`<sup>Required</sup> <a name="launchTemplate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.launchTemplate"></a>

```typescript
public readonly launchTemplate: AutoscalingUpdatePolicyLaunchTemplateOutputReference;
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference">AutoscalingUpdatePolicyLaunchTemplateOutputReference</a>

---

##### `rollingUpdate`<sup>Required</sup> <a name="rollingUpdate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.rollingUpdate"></a>

```typescript
public readonly rollingUpdate: AutoscalingUpdatePolicyRollingUpdateOutputReference;
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference">AutoscalingUpdatePolicyRollingUpdateOutputReference</a>

---

##### `autoScalingGroupNameInput`<sup>Optional</sup> <a name="autoScalingGroupNameInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.autoScalingGroupNameInput"></a>

```typescript
public readonly autoScalingGroupNameInput: string;
```

- *Type:* string

---

##### `instanceRefreshInput`<sup>Optional</sup> <a name="instanceRefreshInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.instanceRefreshInput"></a>

```typescript
public readonly instanceRefreshInput: AutoscalingUpdatePolicyInstanceRefresh | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a> | cdktn.IResolvable

---

##### `launchTemplateInput`<sup>Optional</sup> <a name="launchTemplateInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.launchTemplateInput"></a>

```typescript
public readonly launchTemplateInput: AutoscalingUpdatePolicyLaunchTemplate | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a> | cdktn.IResolvable

---

##### `mixedInstancesPolicyJsonInput`<sup>Optional</sup> <a name="mixedInstancesPolicyJsonInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.mixedInstancesPolicyJsonInput"></a>

```typescript
public readonly mixedInstancesPolicyJsonInput: string;
```

- *Type:* string

---

##### `rollingUpdateInput`<sup>Optional</sup> <a name="rollingUpdateInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.rollingUpdateInput"></a>

```typescript
public readonly rollingUpdateInput: AutoscalingUpdatePolicyRollingUpdate | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a> | cdktn.IResolvable

---

##### `timeoutInput`<sup>Optional</sup> <a name="timeoutInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.timeoutInput"></a>

```typescript
public readonly timeoutInput: number;
```

- *Type:* number

---

##### `triggersInput`<sup>Optional</sup> <a name="triggersInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.triggersInput"></a>

```typescript
public readonly triggersInput: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

##### `autoScalingGroupName`<sup>Required</sup> <a name="autoScalingGroupName" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.autoScalingGroupName"></a>

```typescript
public readonly autoScalingGroupName: string;
```

- *Type:* string

---

##### `mixedInstancesPolicyJson`<sup>Required</sup> <a name="mixedInstancesPolicyJson" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.mixedInstancesPolicyJson"></a>

```typescript
public readonly mixedInstancesPolicyJson: string;
```

- *Type:* string

---

##### `timeout`<sup>Required</sup> <a name="timeout" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.timeout"></a>

```typescript
public readonly timeout: number;
```

- *Type:* number

---

##### `triggers`<sup>Required</sup> <a name="triggers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.triggers"></a>

```typescript
public readonly triggers: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicy.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### AutoscalingUpdatePolicyConfig <a name="AutoscalingUpdatePolicyConfig" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.Initializer"></a>

```typescript
import { autoscalingUpdatePolicy } from '@cdktn/provider-cfncompat'

const autoscalingUpdatePolicyConfig: autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.autoScalingGroupName">autoScalingGroupName</a></code> | <code>string</code> | Name of the Auto Scaling group to roll. Changing it replaces this resource (no roll). |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.triggers">triggers</a></code> | <code>{[ key: string ]: string}</code> | The CloudFormation roll-trigger properties of the group rendered as strings (for RollingUpdate: launch configuration, launch template, subnets, placement group; |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.instanceRefresh">instanceRefresh</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a></code> | CloudFormation `AutoScalingInstanceRefresh`, passed through with CloudFormation's defaults sent explicitly (they differ from the API's). |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.launchTemplate">launchTemplate</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a></code> | The launch template the group should run, passed as the refresh's desired configuration. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.mixedInstancesPolicyJson">mixedInstancesPolicyJson</a></code> | <code>string</code> | The group's `MixedInstancesPolicy` in CloudFormation's shape, as JSON (`jsonencode`), passed as the refresh's desired configuration. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.rollingUpdate">rollingUpdate</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a></code> | CloudFormation `AutoScalingRollingUpdate`, translated at apply time into instance refresh preferences against the group's live desired capacity. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.timeout">timeout</a></code> | <code>number</code> | Seconds to wait for the refresh, 1-129600. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `autoScalingGroupName`<sup>Required</sup> <a name="autoScalingGroupName" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.autoScalingGroupName"></a>

```typescript
public readonly autoScalingGroupName: string;
```

- *Type:* string

Name of the Auto Scaling group to roll. Changing it replaces this resource (no roll).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#auto_scaling_group_name | AutoscalingUpdatePolicy#auto_scaling_group_name}

---

##### `triggers`<sup>Required</sup> <a name="triggers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.triggers"></a>

```typescript
public readonly triggers: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

The CloudFormation roll-trigger properties of the group rendered as strings (for RollingUpdate: launch configuration, launch template, subnets, placement group;

for InstanceRefresh also the mixed instances policy and availability zones). A change in any value rolls the group. With `rolling_update`, skip matching is used only when `launch_template` is the sole changed key: any other changed key replaces every instance, as CloudFormation does.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#triggers | AutoscalingUpdatePolicy#triggers}

---

##### `instanceRefresh`<sup>Optional</sup> <a name="instanceRefresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.instanceRefresh"></a>

```typescript
public readonly instanceRefresh: AutoscalingUpdatePolicyInstanceRefresh;
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a>

CloudFormation `AutoScalingInstanceRefresh`, passed through with CloudFormation's defaults sent explicitly (they differ from the API's).

Exactly one of `rolling_update` and `instance_refresh`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#instance_refresh | AutoscalingUpdatePolicy#instance_refresh}

---

##### `launchTemplate`<sup>Optional</sup> <a name="launchTemplate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.launchTemplate"></a>

```typescript
public readonly launchTemplate: AutoscalingUpdatePolicyLaunchTemplate;
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a>

The launch template the group should run, passed as the refresh's desired configuration.

Exactly one of `launch_template_id` and `launch_template_name`. Conflicts with `mixed_instances_policy_json`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#launch_template | AutoscalingUpdatePolicy#launch_template}

---

##### `mixedInstancesPolicyJson`<sup>Optional</sup> <a name="mixedInstancesPolicyJson" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.mixedInstancesPolicyJson"></a>

```typescript
public readonly mixedInstancesPolicyJson: string;
```

- *Type:* string

The group's `MixedInstancesPolicy` in CloudFormation's shape, as JSON (`jsonencode`), passed as the refresh's desired configuration.

Launch template versions in it follow the same rules as `launch_template.version`. Conflicts with `launch_template`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#mixed_instances_policy_json | AutoscalingUpdatePolicy#mixed_instances_policy_json}

---

##### `rollingUpdate`<sup>Optional</sup> <a name="rollingUpdate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.rollingUpdate"></a>

```typescript
public readonly rollingUpdate: AutoscalingUpdatePolicyRollingUpdate;
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a>

CloudFormation `AutoScalingRollingUpdate`, translated at apply time into instance refresh preferences against the group's live desired capacity.

Exactly one of `rolling_update` and `instance_refresh`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#rolling_update | AutoscalingUpdatePolicy#rolling_update}

---

##### `timeout`<sup>Optional</sup> <a name="timeout" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyConfig.property.timeout"></a>

```typescript
public readonly timeout: number;
```

- *Type:* number

Seconds to wait for the refresh, 1-129600.

Defaults to 129600 (36 hours, CloudFormation's bound). On expiry the refresh is rolled back (or cancelled) and the apply fails.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#timeout | AutoscalingUpdatePolicy#timeout}

---

### AutoscalingUpdatePolicyInstanceRefresh <a name="AutoscalingUpdatePolicyInstanceRefresh" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh.Initializer"></a>

```typescript
import { autoscalingUpdatePolicy } from '@cdktn/provider-cfncompat'

const autoscalingUpdatePolicyInstanceRefresh: autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh.property.preferences">preferences</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a></code> | Refresh preferences, CloudFormation field names. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh.property.strategy">strategy</a></code> | <code>string</code> | `Rolling` (default) or `ReplaceRootVolume`. |

---

##### `preferences`<sup>Optional</sup> <a name="preferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh.property.preferences"></a>

```typescript
public readonly preferences: AutoscalingUpdatePolicyInstanceRefreshPreferences;
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a>

Refresh preferences, CloudFormation field names.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#preferences | AutoscalingUpdatePolicy#preferences}

---

##### `strategy`<sup>Optional</sup> <a name="strategy" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh.property.strategy"></a>

```typescript
public readonly strategy: string;
```

- *Type:* string

`Rolling` (default) or `ReplaceRootVolume`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#strategy | AutoscalingUpdatePolicy#strategy}

---

### AutoscalingUpdatePolicyInstanceRefreshPreferences <a name="AutoscalingUpdatePolicyInstanceRefreshPreferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.Initializer"></a>

```typescript
import { autoscalingUpdatePolicy } from '@cdktn/provider-cfncompat'

const autoscalingUpdatePolicyInstanceRefreshPreferences: autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.alarmSpecification">alarmSpecification</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a></code> | CloudWatch alarms that fail the refresh (and so roll it back) when they go into ALARM. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.bakeTime">bakeTime</a></code> | <code>number</code> | Seconds. Defaults to 0. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.checkpointDelay">checkpointDelay</a></code> | <code>number</code> | Seconds; requires `checkpoint_percentages`. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.checkpointPercentages">checkpointPercentages</a></code> | <code>number[]</code> | Strictly ascending, 1-100. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.instanceWarmup">instanceWarmup</a></code> | <code>number</code> | Seconds. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.maxHealthyPercentage">maxHealthyPercentage</a></code> | <code>number</code> | 100-200, at most 100 above `min_healthy_percentage`, which it requires. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.minHealthyPercentage">minHealthyPercentage</a></code> | <code>number</code> | 0-100. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.scaleInProtectedInstances">scaleInProtectedInstances</a></code> | <code>string</code> | `Refresh`, `Ignore` or `Wait`. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.skipMatching">skipMatching</a></code> | <code>boolean \| cdktn.IResolvable</code> | Defaults to `true` (CloudFormation's default; the API's is `false`). |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.standbyInstances">standbyInstances</a></code> | <code>string</code> | `Terminate`, `Ignore` or `Wait`. |

---

##### `alarmSpecification`<sup>Optional</sup> <a name="alarmSpecification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.alarmSpecification"></a>

```typescript
public readonly alarmSpecification: AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification;
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a>

CloudWatch alarms that fail the refresh (and so roll it back) when they go into ALARM.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#alarm_specification | AutoscalingUpdatePolicy#alarm_specification}

---

##### `bakeTime`<sup>Optional</sup> <a name="bakeTime" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.bakeTime"></a>

```typescript
public readonly bakeTime: number;
```

- *Type:* number

Seconds. Defaults to 0.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#bake_time | AutoscalingUpdatePolicy#bake_time}

---

##### `checkpointDelay`<sup>Optional</sup> <a name="checkpointDelay" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.checkpointDelay"></a>

```typescript
public readonly checkpointDelay: number;
```

- *Type:* number

Seconds; requires `checkpoint_percentages`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#checkpoint_delay | AutoscalingUpdatePolicy#checkpoint_delay}

---

##### `checkpointPercentages`<sup>Optional</sup> <a name="checkpointPercentages" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.checkpointPercentages"></a>

```typescript
public readonly checkpointPercentages: number[];
```

- *Type:* number[]

Strictly ascending, 1-100.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#checkpoint_percentages | AutoscalingUpdatePolicy#checkpoint_percentages}

---

##### `instanceWarmup`<sup>Optional</sup> <a name="instanceWarmup" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.instanceWarmup"></a>

```typescript
public readonly instanceWarmup: number;
```

- *Type:* number

Seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#instance_warmup | AutoscalingUpdatePolicy#instance_warmup}

---

##### `maxHealthyPercentage`<sup>Optional</sup> <a name="maxHealthyPercentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.maxHealthyPercentage"></a>

```typescript
public readonly maxHealthyPercentage: number;
```

- *Type:* number

100-200, at most 100 above `min_healthy_percentage`, which it requires.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#max_healthy_percentage | AutoscalingUpdatePolicy#max_healthy_percentage}

---

##### `minHealthyPercentage`<sup>Optional</sup> <a name="minHealthyPercentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.minHealthyPercentage"></a>

```typescript
public readonly minHealthyPercentage: number;
```

- *Type:* number

0-100.

When neither healthy percentage is set, both come from the group's instance maintenance policy, else 100/110 (`Rolling`) or 90/100 (`ReplaceRootVolume`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#min_healthy_percentage | AutoscalingUpdatePolicy#min_healthy_percentage}

---

##### `scaleInProtectedInstances`<sup>Optional</sup> <a name="scaleInProtectedInstances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.scaleInProtectedInstances"></a>

```typescript
public readonly scaleInProtectedInstances: string;
```

- *Type:* string

`Refresh`, `Ignore` or `Wait`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#scale_in_protected_instances | AutoscalingUpdatePolicy#scale_in_protected_instances}

---

##### `skipMatching`<sup>Optional</sup> <a name="skipMatching" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.skipMatching"></a>

```typescript
public readonly skipMatching: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Defaults to `true` (CloudFormation's default; the API's is `false`).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#skip_matching | AutoscalingUpdatePolicy#skip_matching}

---

##### `standbyInstances`<sup>Optional</sup> <a name="standbyInstances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences.property.standbyInstances"></a>

```typescript
public readonly standbyInstances: string;
```

- *Type:* string

`Terminate`, `Ignore` or `Wait`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#standby_instances | AutoscalingUpdatePolicy#standby_instances}

---

### AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification <a name="AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification.Initializer"></a>

```typescript
import { autoscalingUpdatePolicy } from '@cdktn/provider-cfncompat'

const autoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification: autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification.property.alarms">alarms</a></code> | <code>string[]</code> | Alarm names, at most 10. |

---

##### `alarms`<sup>Optional</sup> <a name="alarms" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification.property.alarms"></a>

```typescript
public readonly alarms: string[];
```

- *Type:* string[]

Alarm names, at most 10.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#alarms | AutoscalingUpdatePolicy#alarms}

---

### AutoscalingUpdatePolicyLaunchTemplate <a name="AutoscalingUpdatePolicyLaunchTemplate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.Initializer"></a>

```typescript
import { autoscalingUpdatePolicy } from '@cdktn/provider-cfncompat'

const autoscalingUpdatePolicyLaunchTemplate: autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.launchTemplateId">launchTemplateId</a></code> | <code>string</code> | Launch template id. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.launchTemplateName">launchTemplateName</a></code> | <code>string</code> | Launch template name. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.version">version</a></code> | <code>string</code> | Version number. |

---

##### `launchTemplateId`<sup>Optional</sup> <a name="launchTemplateId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.launchTemplateId"></a>

```typescript
public readonly launchTemplateId: string;
```

- *Type:* string

Launch template id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#launch_template_id | AutoscalingUpdatePolicy#launch_template_id}

---

##### `launchTemplateName`<sup>Optional</sup> <a name="launchTemplateName" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.launchTemplateName"></a>

```typescript
public readonly launchTemplateName: string;
```

- *Type:* string

Launch template name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#launch_template_name | AutoscalingUpdatePolicy#launch_template_name}

---

##### `version`<sup>Optional</sup> <a name="version" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate.property.version"></a>

```typescript
public readonly version: string;
```

- *Type:* string

Version number.

Unset means the latest version number, resolved at apply time. `$Latest` and `$Default` are refused because Auto Scaling does not allow rollback with them.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#version | AutoscalingUpdatePolicy#version}

---

### AutoscalingUpdatePolicyRollingUpdate <a name="AutoscalingUpdatePolicyRollingUpdate" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.Initializer"></a>

```typescript
import { autoscalingUpdatePolicy } from '@cdktn/provider-cfncompat'

const autoscalingUpdatePolicyRollingUpdate: autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.maxBatchSize">maxBatchSize</a></code> | <code>number</code> | `MaxBatchSize`: instances replaced at a time. Defaults to 1. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.minInstancesInService">minInstancesInService</a></code> | <code>number</code> | `MinInstancesInService`: instances kept in service during the roll. Defaults to 0. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.pauseTime">pauseTime</a></code> | <code>string</code> | `PauseTime`, ISO 8601 (`PT#H#M#S`, at most `PT1H`), sent as the refresh's instance warmup. Defaults to `PT0S`. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.suspendProcesses">suspendProcesses</a></code> | <code>string[]</code> | `SuspendProcesses`: suspended for the roll and always resumed after it. |

---

##### `maxBatchSize`<sup>Optional</sup> <a name="maxBatchSize" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.maxBatchSize"></a>

```typescript
public readonly maxBatchSize: number;
```

- *Type:* number

`MaxBatchSize`: instances replaced at a time. Defaults to 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#max_batch_size | AutoscalingUpdatePolicy#max_batch_size}

---

##### `minInstancesInService`<sup>Optional</sup> <a name="minInstancesInService" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.minInstancesInService"></a>

```typescript
public readonly minInstancesInService: number;
```

- *Type:* number

`MinInstancesInService`: instances kept in service during the roll. Defaults to 0.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#min_instances_in_service | AutoscalingUpdatePolicy#min_instances_in_service}

---

##### `pauseTime`<sup>Optional</sup> <a name="pauseTime" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.pauseTime"></a>

```typescript
public readonly pauseTime: string;
```

- *Type:* string

`PauseTime`, ISO 8601 (`PT#H#M#S`, at most `PT1H`), sent as the refresh's instance warmup. Defaults to `PT0S`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#pause_time | AutoscalingUpdatePolicy#pause_time}

---

##### `suspendProcesses`<sup>Optional</sup> <a name="suspendProcesses" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate.property.suspendProcesses"></a>

```typescript
public readonly suspendProcesses: string[];
```

- *Type:* string[]

`SuspendProcesses`: suspended for the roll and always resumed after it.

`Launch`, `Terminate` and `InstanceRefresh` are skipped because the refresh needs them, and processes already suspended on the group are left alone.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/resources/autoscaling_update_policy#suspend_processes | AutoscalingUpdatePolicy#suspend_processes}

---

## Classes <a name="Classes" id="Classes"></a>

### AutoscalingUpdatePolicyInstanceRefreshOutputReference <a name="AutoscalingUpdatePolicyInstanceRefreshOutputReference" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.Initializer"></a>

```typescript
import { autoscalingUpdatePolicy } from '@cdktn/provider-cfncompat'

new autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences">putPreferences</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resetPreferences">resetPreferences</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resetStrategy">resetStrategy</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putPreferences` <a name="putPreferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences"></a>

```typescript
public putPreferences(value: AutoscalingUpdatePolicyInstanceRefreshPreferences): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.putPreferences.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a>

---

##### `resetPreferences` <a name="resetPreferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resetPreferences"></a>

```typescript
public resetPreferences(): void
```

##### `resetStrategy` <a name="resetStrategy" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.resetStrategy"></a>

```typescript
public resetStrategy(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.preferences">preferences</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference">AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.preferencesInput">preferencesInput</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.strategyInput">strategyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.strategy">strategy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `preferences`<sup>Required</sup> <a name="preferences" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.preferences"></a>

```typescript
public readonly preferences: AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference;
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference">AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference</a>

---

##### `preferencesInput`<sup>Optional</sup> <a name="preferencesInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.preferencesInput"></a>

```typescript
public readonly preferencesInput: IResolvable | AutoscalingUpdatePolicyInstanceRefreshPreferences;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a>

---

##### `strategyInput`<sup>Optional</sup> <a name="strategyInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.strategyInput"></a>

```typescript
public readonly strategyInput: string;
```

- *Type:* string

---

##### `strategy`<sup>Required</sup> <a name="strategy" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.strategy"></a>

```typescript
public readonly strategy: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: AutoscalingUpdatePolicyInstanceRefresh | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefresh">AutoscalingUpdatePolicyInstanceRefresh</a> | cdktn.IResolvable

---


### AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference <a name="AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.Initializer"></a>

```typescript
import { autoscalingUpdatePolicy } from '@cdktn/provider-cfncompat'

new autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.resetAlarms">resetAlarms</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAlarms` <a name="resetAlarms" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.resetAlarms"></a>

```typescript
public resetAlarms(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.alarmsInput">alarmsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.alarms">alarms</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `alarmsInput`<sup>Optional</sup> <a name="alarmsInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.alarmsInput"></a>

```typescript
public readonly alarmsInput: string[];
```

- *Type:* string[]

---

##### `alarms`<sup>Required</sup> <a name="alarms" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.alarms"></a>

```typescript
public readonly alarms: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a> | cdktn.IResolvable

---


### AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference <a name="AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.Initializer"></a>

```typescript
import { autoscalingUpdatePolicy } from '@cdktn/provider-cfncompat'

new autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.putAlarmSpecification">putAlarmSpecification</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetAlarmSpecification">resetAlarmSpecification</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetBakeTime">resetBakeTime</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetCheckpointDelay">resetCheckpointDelay</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetCheckpointPercentages">resetCheckpointPercentages</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetInstanceWarmup">resetInstanceWarmup</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetMaxHealthyPercentage">resetMaxHealthyPercentage</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetMinHealthyPercentage">resetMinHealthyPercentage</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetScaleInProtectedInstances">resetScaleInProtectedInstances</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetSkipMatching">resetSkipMatching</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetStandbyInstances">resetStandbyInstances</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAlarmSpecification` <a name="putAlarmSpecification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.putAlarmSpecification"></a>

```typescript
public putAlarmSpecification(value: AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.putAlarmSpecification.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a>

---

##### `resetAlarmSpecification` <a name="resetAlarmSpecification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetAlarmSpecification"></a>

```typescript
public resetAlarmSpecification(): void
```

##### `resetBakeTime` <a name="resetBakeTime" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetBakeTime"></a>

```typescript
public resetBakeTime(): void
```

##### `resetCheckpointDelay` <a name="resetCheckpointDelay" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetCheckpointDelay"></a>

```typescript
public resetCheckpointDelay(): void
```

##### `resetCheckpointPercentages` <a name="resetCheckpointPercentages" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetCheckpointPercentages"></a>

```typescript
public resetCheckpointPercentages(): void
```

##### `resetInstanceWarmup` <a name="resetInstanceWarmup" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetInstanceWarmup"></a>

```typescript
public resetInstanceWarmup(): void
```

##### `resetMaxHealthyPercentage` <a name="resetMaxHealthyPercentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetMaxHealthyPercentage"></a>

```typescript
public resetMaxHealthyPercentage(): void
```

##### `resetMinHealthyPercentage` <a name="resetMinHealthyPercentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetMinHealthyPercentage"></a>

```typescript
public resetMinHealthyPercentage(): void
```

##### `resetScaleInProtectedInstances` <a name="resetScaleInProtectedInstances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetScaleInProtectedInstances"></a>

```typescript
public resetScaleInProtectedInstances(): void
```

##### `resetSkipMatching` <a name="resetSkipMatching" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetSkipMatching"></a>

```typescript
public resetSkipMatching(): void
```

##### `resetStandbyInstances` <a name="resetStandbyInstances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.resetStandbyInstances"></a>

```typescript
public resetStandbyInstances(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.alarmSpecification">alarmSpecification</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.alarmSpecificationInput">alarmSpecificationInput</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a> \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.bakeTimeInput">bakeTimeInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointDelayInput">checkpointDelayInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointPercentagesInput">checkpointPercentagesInput</a></code> | <code>number[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.instanceWarmupInput">instanceWarmupInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.maxHealthyPercentageInput">maxHealthyPercentageInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.minHealthyPercentageInput">minHealthyPercentageInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.scaleInProtectedInstancesInput">scaleInProtectedInstancesInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.skipMatchingInput">skipMatchingInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.standbyInstancesInput">standbyInstancesInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.bakeTime">bakeTime</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointDelay">checkpointDelay</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointPercentages">checkpointPercentages</a></code> | <code>number[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.instanceWarmup">instanceWarmup</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.maxHealthyPercentage">maxHealthyPercentage</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.minHealthyPercentage">minHealthyPercentage</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.scaleInProtectedInstances">scaleInProtectedInstances</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.skipMatching">skipMatching</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.standbyInstances">standbyInstances</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `alarmSpecification`<sup>Required</sup> <a name="alarmSpecification" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.alarmSpecification"></a>

```typescript
public readonly alarmSpecification: AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference;
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecificationOutputReference</a>

---

##### `alarmSpecificationInput`<sup>Optional</sup> <a name="alarmSpecificationInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.alarmSpecificationInput"></a>

```typescript
public readonly alarmSpecificationInput: AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification">AutoscalingUpdatePolicyInstanceRefreshPreferencesAlarmSpecification</a> | cdktn.IResolvable

---

##### `bakeTimeInput`<sup>Optional</sup> <a name="bakeTimeInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.bakeTimeInput"></a>

```typescript
public readonly bakeTimeInput: number;
```

- *Type:* number

---

##### `checkpointDelayInput`<sup>Optional</sup> <a name="checkpointDelayInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointDelayInput"></a>

```typescript
public readonly checkpointDelayInput: number;
```

- *Type:* number

---

##### `checkpointPercentagesInput`<sup>Optional</sup> <a name="checkpointPercentagesInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointPercentagesInput"></a>

```typescript
public readonly checkpointPercentagesInput: number[];
```

- *Type:* number[]

---

##### `instanceWarmupInput`<sup>Optional</sup> <a name="instanceWarmupInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.instanceWarmupInput"></a>

```typescript
public readonly instanceWarmupInput: number;
```

- *Type:* number

---

##### `maxHealthyPercentageInput`<sup>Optional</sup> <a name="maxHealthyPercentageInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.maxHealthyPercentageInput"></a>

```typescript
public readonly maxHealthyPercentageInput: number;
```

- *Type:* number

---

##### `minHealthyPercentageInput`<sup>Optional</sup> <a name="minHealthyPercentageInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.minHealthyPercentageInput"></a>

```typescript
public readonly minHealthyPercentageInput: number;
```

- *Type:* number

---

##### `scaleInProtectedInstancesInput`<sup>Optional</sup> <a name="scaleInProtectedInstancesInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.scaleInProtectedInstancesInput"></a>

```typescript
public readonly scaleInProtectedInstancesInput: string;
```

- *Type:* string

---

##### `skipMatchingInput`<sup>Optional</sup> <a name="skipMatchingInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.skipMatchingInput"></a>

```typescript
public readonly skipMatchingInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `standbyInstancesInput`<sup>Optional</sup> <a name="standbyInstancesInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.standbyInstancesInput"></a>

```typescript
public readonly standbyInstancesInput: string;
```

- *Type:* string

---

##### `bakeTime`<sup>Required</sup> <a name="bakeTime" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.bakeTime"></a>

```typescript
public readonly bakeTime: number;
```

- *Type:* number

---

##### `checkpointDelay`<sup>Required</sup> <a name="checkpointDelay" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointDelay"></a>

```typescript
public readonly checkpointDelay: number;
```

- *Type:* number

---

##### `checkpointPercentages`<sup>Required</sup> <a name="checkpointPercentages" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.checkpointPercentages"></a>

```typescript
public readonly checkpointPercentages: number[];
```

- *Type:* number[]

---

##### `instanceWarmup`<sup>Required</sup> <a name="instanceWarmup" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.instanceWarmup"></a>

```typescript
public readonly instanceWarmup: number;
```

- *Type:* number

---

##### `maxHealthyPercentage`<sup>Required</sup> <a name="maxHealthyPercentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.maxHealthyPercentage"></a>

```typescript
public readonly maxHealthyPercentage: number;
```

- *Type:* number

---

##### `minHealthyPercentage`<sup>Required</sup> <a name="minHealthyPercentage" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.minHealthyPercentage"></a>

```typescript
public readonly minHealthyPercentage: number;
```

- *Type:* number

---

##### `scaleInProtectedInstances`<sup>Required</sup> <a name="scaleInProtectedInstances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.scaleInProtectedInstances"></a>

```typescript
public readonly scaleInProtectedInstances: string;
```

- *Type:* string

---

##### `skipMatching`<sup>Required</sup> <a name="skipMatching" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.skipMatching"></a>

```typescript
public readonly skipMatching: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `standbyInstances`<sup>Required</sup> <a name="standbyInstances" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.standbyInstances"></a>

```typescript
public readonly standbyInstances: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferencesOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | AutoscalingUpdatePolicyInstanceRefreshPreferences;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyInstanceRefreshPreferences">AutoscalingUpdatePolicyInstanceRefreshPreferences</a>

---


### AutoscalingUpdatePolicyLaunchTemplateOutputReference <a name="AutoscalingUpdatePolicyLaunchTemplateOutputReference" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.Initializer"></a>

```typescript
import { autoscalingUpdatePolicy } from '@cdktn/provider-cfncompat'

new autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetLaunchTemplateId">resetLaunchTemplateId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetLaunchTemplateName">resetLaunchTemplateName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetVersion">resetVersion</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetLaunchTemplateId` <a name="resetLaunchTemplateId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetLaunchTemplateId"></a>

```typescript
public resetLaunchTemplateId(): void
```

##### `resetLaunchTemplateName` <a name="resetLaunchTemplateName" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetLaunchTemplateName"></a>

```typescript
public resetLaunchTemplateName(): void
```

##### `resetVersion` <a name="resetVersion" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.resetVersion"></a>

```typescript
public resetVersion(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateIdInput">launchTemplateIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateNameInput">launchTemplateNameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.versionInput">versionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateId">launchTemplateId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateName">launchTemplateName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.version">version</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `launchTemplateIdInput`<sup>Optional</sup> <a name="launchTemplateIdInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateIdInput"></a>

```typescript
public readonly launchTemplateIdInput: string;
```

- *Type:* string

---

##### `launchTemplateNameInput`<sup>Optional</sup> <a name="launchTemplateNameInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateNameInput"></a>

```typescript
public readonly launchTemplateNameInput: string;
```

- *Type:* string

---

##### `versionInput`<sup>Optional</sup> <a name="versionInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.versionInput"></a>

```typescript
public readonly versionInput: string;
```

- *Type:* string

---

##### `launchTemplateId`<sup>Required</sup> <a name="launchTemplateId" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateId"></a>

```typescript
public readonly launchTemplateId: string;
```

- *Type:* string

---

##### `launchTemplateName`<sup>Required</sup> <a name="launchTemplateName" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.launchTemplateName"></a>

```typescript
public readonly launchTemplateName: string;
```

- *Type:* string

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.version"></a>

```typescript
public readonly version: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplateOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: AutoscalingUpdatePolicyLaunchTemplate | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyLaunchTemplate">AutoscalingUpdatePolicyLaunchTemplate</a> | cdktn.IResolvable

---


### AutoscalingUpdatePolicyRollingUpdateOutputReference <a name="AutoscalingUpdatePolicyRollingUpdateOutputReference" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.Initializer"></a>

```typescript
import { autoscalingUpdatePolicy } from '@cdktn/provider-cfncompat'

new autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetMaxBatchSize">resetMaxBatchSize</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetMinInstancesInService">resetMinInstancesInService</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetPauseTime">resetPauseTime</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetSuspendProcesses">resetSuspendProcesses</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetMaxBatchSize` <a name="resetMaxBatchSize" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetMaxBatchSize"></a>

```typescript
public resetMaxBatchSize(): void
```

##### `resetMinInstancesInService` <a name="resetMinInstancesInService" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetMinInstancesInService"></a>

```typescript
public resetMinInstancesInService(): void
```

##### `resetPauseTime` <a name="resetPauseTime" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetPauseTime"></a>

```typescript
public resetPauseTime(): void
```

##### `resetSuspendProcesses` <a name="resetSuspendProcesses" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.resetSuspendProcesses"></a>

```typescript
public resetSuspendProcesses(): void
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.maxBatchSizeInput">maxBatchSizeInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.minInstancesInServiceInput">minInstancesInServiceInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.pauseTimeInput">pauseTimeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.suspendProcessesInput">suspendProcessesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.maxBatchSize">maxBatchSize</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.minInstancesInService">minInstancesInService</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.pauseTime">pauseTime</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.suspendProcesses">suspendProcesses</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a> \| cdktn.IResolvable</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `maxBatchSizeInput`<sup>Optional</sup> <a name="maxBatchSizeInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.maxBatchSizeInput"></a>

```typescript
public readonly maxBatchSizeInput: number;
```

- *Type:* number

---

##### `minInstancesInServiceInput`<sup>Optional</sup> <a name="minInstancesInServiceInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.minInstancesInServiceInput"></a>

```typescript
public readonly minInstancesInServiceInput: number;
```

- *Type:* number

---

##### `pauseTimeInput`<sup>Optional</sup> <a name="pauseTimeInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.pauseTimeInput"></a>

```typescript
public readonly pauseTimeInput: string;
```

- *Type:* string

---

##### `suspendProcessesInput`<sup>Optional</sup> <a name="suspendProcessesInput" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.suspendProcessesInput"></a>

```typescript
public readonly suspendProcessesInput: string[];
```

- *Type:* string[]

---

##### `maxBatchSize`<sup>Required</sup> <a name="maxBatchSize" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.maxBatchSize"></a>

```typescript
public readonly maxBatchSize: number;
```

- *Type:* number

---

##### `minInstancesInService`<sup>Required</sup> <a name="minInstancesInService" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.minInstancesInService"></a>

```typescript
public readonly minInstancesInService: number;
```

- *Type:* number

---

##### `pauseTime`<sup>Required</sup> <a name="pauseTime" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.pauseTime"></a>

```typescript
public readonly pauseTime: string;
```

- *Type:* string

---

##### `suspendProcesses`<sup>Required</sup> <a name="suspendProcesses" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.suspendProcesses"></a>

```typescript
public readonly suspendProcesses: string[];
```

- *Type:* string[]

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdateOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: AutoscalingUpdatePolicyRollingUpdate | IResolvable;
```

- *Type:* <a href="#@cdktn/provider-cfncompat.autoscalingUpdatePolicy.AutoscalingUpdatePolicyRollingUpdate">AutoscalingUpdatePolicyRollingUpdate</a> | cdktn.IResolvable

---



