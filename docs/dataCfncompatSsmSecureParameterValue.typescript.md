# `dataCfncompatSsmSecureParameterValue` Submodule <a name="`dataCfncompatSsmSecureParameterValue` Submodule" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataCfncompatSsmSecureParameterValue <a name="DataCfncompatSsmSecureParameterValue" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value | cfncompat_ssm_secure_parameter_value}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer"></a>

```typescript
import { dataCfncompatSsmSecureParameterValue } from '@cdktn/provider-cfncompat'

new dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue(scope: Construct, id: string, config: DataCfncompatSsmSecureParameterValueConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig">DataCfncompatSsmSecureParameterValueConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig">DataCfncompatSsmSecureParameterValueConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetLabel">resetLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetSuppressStateWarning">resetSuppressStateWarning</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetVersion">resetVersion</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `resetLabel` <a name="resetLabel" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetLabel"></a>

```typescript
public resetLabel(): void
```

##### `resetSuppressStateWarning` <a name="resetSuppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetSuppressStateWarning"></a>

```typescript
public resetSuppressStateWarning(): void
```

##### `resetVersion` <a name="resetVersion" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.resetVersion"></a>

```typescript
public resetVersion(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataCfncompatSsmSecureParameterValue resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isConstruct"></a>

```typescript
import { dataCfncompatSsmSecureParameterValue } from '@cdktn/provider-cfncompat'

dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isConstruct(x: any)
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

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformElement"></a>

```typescript
import { dataCfncompatSsmSecureParameterValue } from '@cdktn/provider-cfncompat'

dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformDataSource"></a>

```typescript
import { dataCfncompatSsmSecureParameterValue } from '@cdktn/provider-cfncompat'

dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport"></a>

```typescript
import { dataCfncompatSsmSecureParameterValue } from '@cdktn/provider-cfncompat'

dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataCfncompatSsmSecureParameterValue resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataCfncompatSsmSecureParameterValue to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataCfncompatSsmSecureParameterValue that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataCfncompatSsmSecureParameterValue to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.arn">arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.lastModifiedDate">lastModifiedDate</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.resolvedVersion">resolvedVersion</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.type">type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.labelInput">labelInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.suppressStateWarningInput">suppressStateWarningInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.versionInput">versionInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.label">label</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.suppressStateWarning">suppressStateWarning</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.version">version</a></code> | <code>number</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.arn"></a>

```typescript
public readonly arn: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `lastModifiedDate`<sup>Required</sup> <a name="lastModifiedDate" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.lastModifiedDate"></a>

```typescript
public readonly lastModifiedDate: string;
```

- *Type:* string

---

##### `resolvedVersion`<sup>Required</sup> <a name="resolvedVersion" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.resolvedVersion"></a>

```typescript
public readonly resolvedVersion: number;
```

- *Type:* number

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.type"></a>

```typescript
public readonly type: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `labelInput`<sup>Optional</sup> <a name="labelInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.labelInput"></a>

```typescript
public readonly labelInput: string;
```

- *Type:* string

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `suppressStateWarningInput`<sup>Optional</sup> <a name="suppressStateWarningInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.suppressStateWarningInput"></a>

```typescript
public readonly suppressStateWarningInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `versionInput`<sup>Optional</sup> <a name="versionInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.versionInput"></a>

```typescript
public readonly versionInput: number;
```

- *Type:* number

---

##### `label`<sup>Required</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.label"></a>

```typescript
public readonly label: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `suppressStateWarning`<sup>Required</sup> <a name="suppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.suppressStateWarning"></a>

```typescript
public readonly suppressStateWarning: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.version"></a>

```typescript
public readonly version: number;
```

- *Type:* number

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValue.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataCfncompatSsmSecureParameterValueConfig <a name="DataCfncompatSsmSecureParameterValueConfig" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.Initializer"></a>

```typescript
import { dataCfncompatSsmSecureParameterValue } from '@cdktn/provider-cfncompat'

const dataCfncompatSsmSecureParameterValueConfig: dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.name">name</a></code> | <code>string</code> | The Systems Manager parameter name, or its full ARN. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.label">label</a></code> | <code>string</code> | Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.suppressStateWarning">suppressStateWarning</a></code> | <code>boolean \| cdktn.IResolvable</code> | Suppress the per-read warning that the decrypted value is stored in Terraform state. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.version">version</a></code> | <code>number</code> | Pin the read to a specific parameter version, as the `version` segment of `{{resolve:ssm-secure:name:version}}` does. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

The Systems Manager parameter name, or its full ARN.

Names are case-sensitive. CloudFormation cannot read a secure string from another account or a public parameter; this data source is a superset there, because `GetParameter` is.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#name | DataCfncompatSsmSecureParameterValue#name}

---

##### `label`<sup>Optional</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.label"></a>

```typescript
public readonly label: string;
```

- *Type:* string

Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`.

~> A **cfncompat extension, not a polyfill**: a label in an `ssm-secure` reference is rejected by CloudFormation with *"Incorrect format is used in the following SSM reference"* (T8e). A synthesis backend must never emit it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#label | DataCfncompatSsmSecureParameterValue#label}

---

##### `suppressStateWarning`<sup>Optional</sup> <a name="suppressStateWarning" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.suppressStateWarning"></a>

```typescript
public readonly suppressStateWarning: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Suppress the per-read warning that the decrypted value is stored in Terraform state.

Defaults to `false`. Set it to `true` once the state-exposure trade-off has been consciously accepted (for example under OpenTofu state encryption), so the warning does not drown out real diagnostics on every plan.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#suppress_state_warning | DataCfncompatSsmSecureParameterValue#suppress_state_warning}

---

##### `version`<sup>Optional</sup> <a name="version" id="@cdktn/provider-cfncompat.dataCfncompatSsmSecureParameterValue.DataCfncompatSsmSecureParameterValueConfig.property.version"></a>

```typescript
public readonly version: number;
```

- *Type:* number

Pin the read to a specific parameter version, as the `version` segment of `{{resolve:ssm-secure:name:version}}` does.

Mutually exclusive with `label`. Unset means the latest version at read time.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_secure_parameter_value#version | DataCfncompatSsmSecureParameterValue#version}

---



