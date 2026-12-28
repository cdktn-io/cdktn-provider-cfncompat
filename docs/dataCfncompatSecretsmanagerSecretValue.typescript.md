# `dataCfncompatSecretsmanagerSecretValue` Submodule <a name="`dataCfncompatSecretsmanagerSecretValue` Submodule" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataCfncompatSecretsmanagerSecretValue <a name="DataCfncompatSecretsmanagerSecretValue" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value | cfncompat_secretsmanager_secret_value}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer"></a>

```typescript
import { dataCfncompatSecretsmanagerSecretValue } from '@cdktn/provider-cfncompat'

new dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue(scope: Construct, id: string, config: DataCfncompatSecretsmanagerSecretValueConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig">DataCfncompatSecretsmanagerSecretValueConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig">DataCfncompatSecretsmanagerSecretValueConfig</a>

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

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `resetJsonKey` <a name="resetJsonKey" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetJsonKey"></a>

```typescript
public resetJsonKey(): void
```

##### `resetSuppressStateWarning` <a name="resetSuppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetSuppressStateWarning"></a>

```typescript
public resetSuppressStateWarning(): void
```

##### `resetVersionId` <a name="resetVersionId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetVersionId"></a>

```typescript
public resetVersionId(): void
```

##### `resetVersionStage` <a name="resetVersionStage" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.resetVersionStage"></a>

```typescript
public resetVersionStage(): void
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

```typescript
import { dataCfncompatSecretsmanagerSecretValue } from '@cdktn/provider-cfncompat'

dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isConstruct(x: any)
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

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformElement"></a>

```typescript
import { dataCfncompatSecretsmanagerSecretValue } from '@cdktn/provider-cfncompat'

dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformDataSource"></a>

```typescript
import { dataCfncompatSecretsmanagerSecretValue } from '@cdktn/provider-cfncompat'

dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport"></a>

```typescript
import { dataCfncompatSecretsmanagerSecretValue } from '@cdktn/provider-cfncompat'

dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataCfncompatSecretsmanagerSecretValue resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataCfncompatSecretsmanagerSecretValue to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataCfncompatSecretsmanagerSecretValue that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataCfncompatSecretsmanagerSecretValue to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.arn">arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.createdDate">createdDate</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.resolvedVersionId">resolvedVersionId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStages">versionStages</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.jsonKeyInput">jsonKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.secretIdInput">secretIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.suppressStateWarningInput">suppressStateWarningInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionIdInput">versionIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStageInput">versionStageInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.jsonKey">jsonKey</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.secretId">secretId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.suppressStateWarning">suppressStateWarning</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionId">versionId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStage">versionStage</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.arn"></a>

```typescript
public readonly arn: string;
```

- *Type:* string

---

##### `createdDate`<sup>Required</sup> <a name="createdDate" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.createdDate"></a>

```typescript
public readonly createdDate: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `resolvedVersionId`<sup>Required</sup> <a name="resolvedVersionId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.resolvedVersionId"></a>

```typescript
public readonly resolvedVersionId: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `versionStages`<sup>Required</sup> <a name="versionStages" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStages"></a>

```typescript
public readonly versionStages: string[];
```

- *Type:* string[]

---

##### `jsonKeyInput`<sup>Optional</sup> <a name="jsonKeyInput" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.jsonKeyInput"></a>

```typescript
public readonly jsonKeyInput: string;
```

- *Type:* string

---

##### `secretIdInput`<sup>Optional</sup> <a name="secretIdInput" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.secretIdInput"></a>

```typescript
public readonly secretIdInput: string;
```

- *Type:* string

---

##### `suppressStateWarningInput`<sup>Optional</sup> <a name="suppressStateWarningInput" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.suppressStateWarningInput"></a>

```typescript
public readonly suppressStateWarningInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `versionIdInput`<sup>Optional</sup> <a name="versionIdInput" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionIdInput"></a>

```typescript
public readonly versionIdInput: string;
```

- *Type:* string

---

##### `versionStageInput`<sup>Optional</sup> <a name="versionStageInput" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStageInput"></a>

```typescript
public readonly versionStageInput: string;
```

- *Type:* string

---

##### `jsonKey`<sup>Required</sup> <a name="jsonKey" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.jsonKey"></a>

```typescript
public readonly jsonKey: string;
```

- *Type:* string

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

---

##### `suppressStateWarning`<sup>Required</sup> <a name="suppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.suppressStateWarning"></a>

```typescript
public readonly suppressStateWarning: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `versionId`<sup>Required</sup> <a name="versionId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

---

##### `versionStage`<sup>Required</sup> <a name="versionStage" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValue.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataCfncompatSecretsmanagerSecretValueConfig <a name="DataCfncompatSecretsmanagerSecretValueConfig" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.Initializer"></a>

```typescript
import { dataCfncompatSecretsmanagerSecretValue } from '@cdktn/provider-cfncompat'

const dataCfncompatSecretsmanagerSecretValueConfig: dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.secretId">secretId</a></code> | <code>string</code> | The name or ARN of the secret -- the `secret-id` segment of the dynamic reference. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.jsonKey">jsonKey</a></code> | <code>string</code> | The key of the key/value pair inside the JSON `SecretString` whose value to return -- the `json-key` segment. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.suppressStateWarning">suppressStateWarning</a></code> | <code>boolean \| cdktn.IResolvable</code> | Suppress the per-read warning that the resolved secret is stored in Terraform state. Defaults to `false`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.versionId">versionId</a></code> | <code>string</code> | The unique identifier of the secret version to read -- the `version-id` segment. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.versionStage">versionStage</a></code> | <code>string</code> | The staging label of the secret version to read -- the `version-stage` segment. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `secretId`<sup>Required</sup> <a name="secretId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.secretId"></a>

```typescript
public readonly secretId: string;
```

- *Type:* string

The name or ARN of the secret -- the `secret-id` segment of the dynamic reference.

A secret in **another AWS account** must be given as its full ARN, exactly as CloudFormation requires.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#secret_id | DataCfncompatSecretsmanagerSecretValue#secret_id}

---

##### `jsonKey`<sup>Optional</sup> <a name="jsonKey" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.jsonKey"></a>

```typescript
public readonly jsonKey: string;
```

- *Type:* string

The key of the key/value pair inside the JSON `SecretString` whose value to return -- the `json-key` segment.

Unset returns the entire `SecretString`.

The secret must then parse as a JSON **object** and contain the key; either failure is an error, as it is in CloudFormation. The key's value may be a JSON string, number or boolean (rendered as written); an object, array or `null` is an error, since there is no single string to substitute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#json_key | DataCfncompatSecretsmanagerSecretValue#json_key}

---

##### `suppressStateWarning`<sup>Optional</sup> <a name="suppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.suppressStateWarning"></a>

```typescript
public readonly suppressStateWarning: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Suppress the per-read warning that the resolved secret is stored in Terraform state. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#suppress_state_warning | DataCfncompatSecretsmanagerSecretValue#suppress_state_warning}

---

##### `versionId`<sup>Optional</sup> <a name="versionId" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.versionId"></a>

```typescript
public readonly versionId: string;
```

- *Type:* string

The unique identifier of the secret version to read -- the `version-id` segment.

See `version_stage` for how the two interact.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#version_id | DataCfncompatSecretsmanagerSecretValue#version_id}

---

##### `versionStage`<sup>Optional</sup> <a name="versionStage" id="@cdktn/provider-cfncompat.dataCfncompatSecretsmanagerSecretValue.DataCfncompatSecretsmanagerSecretValueConfig.property.versionStage"></a>

```typescript
public readonly versionStage: string;
```

- *Type:* string

The staging label of the secret version to read -- the `version-stage` segment.

When neither `version_stage` nor `version_id` is set, Secrets Manager returns the `AWSCURRENT` version, which is also CloudFormation's default.

Both `version_stage` and `version_id` may be set: `GetSecretValue` then requires that the stage actually be attached to that version and errors if it is not. That is the API's own rule and this data source passes both through unchanged. Prefer setting neither, so secret rotation works without a configuration change.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/secretsmanager_secret_value#version_stage | DataCfncompatSecretsmanagerSecretValue#version_stage}

---



