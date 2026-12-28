# `dataCfncompatSsmParameterValue` Submodule <a name="`dataCfncompatSsmParameterValue` Submodule" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataCfncompatSsmParameterValue <a name="DataCfncompatSsmParameterValue" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value | cfncompat_ssm_parameter_value}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer"></a>

```typescript
import { dataCfncompatSsmParameterValue } from '@cdktn/provider-cfncompat'

new dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue(scope: Construct, id: string, config: DataCfncompatSsmParameterValueConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig">DataCfncompatSsmParameterValueConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig">DataCfncompatSsmParameterValueConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetAllowedPattern">resetAllowedPattern</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetAllowedValues">resetAllowedValues</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetLabel">resetLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetValidate">resetValidate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetValueType">resetValueType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetVersion">resetVersion</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `resetAllowedPattern` <a name="resetAllowedPattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetAllowedPattern"></a>

```typescript
public resetAllowedPattern(): void
```

##### `resetAllowedValues` <a name="resetAllowedValues" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetAllowedValues"></a>

```typescript
public resetAllowedValues(): void
```

##### `resetLabel` <a name="resetLabel" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetLabel"></a>

```typescript
public resetLabel(): void
```

##### `resetValidate` <a name="resetValidate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetValidate"></a>

```typescript
public resetValidate(): void
```

##### `resetValueType` <a name="resetValueType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetValueType"></a>

```typescript
public resetValueType(): void
```

##### `resetVersion` <a name="resetVersion" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.resetVersion"></a>

```typescript
public resetVersion(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataCfncompatSsmParameterValue resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isConstruct"></a>

```typescript
import { dataCfncompatSsmParameterValue } from '@cdktn/provider-cfncompat'

dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isTerraformElement"></a>

```typescript
import { dataCfncompatSsmParameterValue } from '@cdktn/provider-cfncompat'

dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isTerraformDataSource"></a>

```typescript
import { dataCfncompatSsmParameterValue } from '@cdktn/provider-cfncompat'

dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.generateConfigForImport"></a>

```typescript
import { dataCfncompatSsmParameterValue } from '@cdktn/provider-cfncompat'

dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataCfncompatSsmParameterValue resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataCfncompatSsmParameterValue to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataCfncompatSsmParameterValue that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataCfncompatSsmParameterValue to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.arn">arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.dataType">dataType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.lastModifiedDate">lastModifiedDate</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.resolvedVersion">resolvedVersion</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.type">type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedPatternInput">allowedPatternInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedValuesInput">allowedValuesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.labelInput">labelInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.validateInput">validateInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.valueTypeInput">valueTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.versionInput">versionInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedPattern">allowedPattern</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedValues">allowedValues</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.label">label</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.validate">validate</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.valueType">valueType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.version">version</a></code> | <code>number</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.arn"></a>

```typescript
public readonly arn: string;
```

- *Type:* string

---

##### `dataType`<sup>Required</sup> <a name="dataType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.dataType"></a>

```typescript
public readonly dataType: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `lastModifiedDate`<sup>Required</sup> <a name="lastModifiedDate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.lastModifiedDate"></a>

```typescript
public readonly lastModifiedDate: string;
```

- *Type:* string

---

##### `resolvedVersion`<sup>Required</sup> <a name="resolvedVersion" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.resolvedVersion"></a>

```typescript
public readonly resolvedVersion: number;
```

- *Type:* number

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.type"></a>

```typescript
public readonly type: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `allowedPatternInput`<sup>Optional</sup> <a name="allowedPatternInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedPatternInput"></a>

```typescript
public readonly allowedPatternInput: string;
```

- *Type:* string

---

##### `allowedValuesInput`<sup>Optional</sup> <a name="allowedValuesInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedValuesInput"></a>

```typescript
public readonly allowedValuesInput: string[];
```

- *Type:* string[]

---

##### `labelInput`<sup>Optional</sup> <a name="labelInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.labelInput"></a>

```typescript
public readonly labelInput: string;
```

- *Type:* string

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `validateInput`<sup>Optional</sup> <a name="validateInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.validateInput"></a>

```typescript
public readonly validateInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `valueTypeInput`<sup>Optional</sup> <a name="valueTypeInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.valueTypeInput"></a>

```typescript
public readonly valueTypeInput: string;
```

- *Type:* string

---

##### `versionInput`<sup>Optional</sup> <a name="versionInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.versionInput"></a>

```typescript
public readonly versionInput: number;
```

- *Type:* number

---

##### `allowedPattern`<sup>Required</sup> <a name="allowedPattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedPattern"></a>

```typescript
public readonly allowedPattern: string;
```

- *Type:* string

---

##### `allowedValues`<sup>Required</sup> <a name="allowedValues" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.allowedValues"></a>

```typescript
public readonly allowedValues: string[];
```

- *Type:* string[]

---

##### `label`<sup>Required</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.label"></a>

```typescript
public readonly label: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `validate`<sup>Required</sup> <a name="validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.validate"></a>

```typescript
public readonly validate: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `valueType`<sup>Required</sup> <a name="valueType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.valueType"></a>

```typescript
public readonly valueType: string;
```

- *Type:* string

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.version"></a>

```typescript
public readonly version: number;
```

- *Type:* number

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValue.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataCfncompatSsmParameterValueConfig <a name="DataCfncompatSsmParameterValueConfig" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.Initializer"></a>

```typescript
import { dataCfncompatSsmParameterValue } from '@cdktn/provider-cfncompat'

const dataCfncompatSsmParameterValueConfig: dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.name">name</a></code> | <code>string</code> | The Systems Manager parameter name (for example `/aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64`), or its full ARN. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.allowedPattern">allowedPattern</a></code> | <code>string</code> | A regular expression the resolved value must match **in full** (the expression is anchored at both ends). |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.allowedValues">allowedValues</a></code> | <code>string[]</code> | The exact set of values the resolved value may take. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.label">label</a></code> | <code>string</code> | Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.validate">validate</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether an AWS-specific `value_type` also checks that the resolved value **exists** in this account and region -- the check CloudFormation performs when it validates a typed parameter. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.valueType">valueType</a></code> | <code>string</code> | The CloudFormation **inner type** of `AWS::SSM::Parameter::Value<...>`. It has **no default**, because unset and set are two different CloudFormation resolution paths:. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.version">version</a></code> | <code>number</code> | Pin the read to a specific parameter version, as the `version` segment of `{{resolve:ssm:name:version}}` does -- and, verified live (T1), as a `name:version` value behind an `AWS::SSM::Parameter::Value<...>` parameter does too, including in its `Default`. Mutually exclusive with `label`. Unset means the latest version **at read time**, which Terraform repeats on every plan. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

The Systems Manager parameter name (for example `/aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64`), or its full ARN.

A parameter shared from another AWS account must be given as its full ARN -- which CloudFormation supports for the `AWS::SSM::Parameter::Value<...>` parameter type but not for `{{resolve:ssm:...}}` dynamic references, so this data source is a superset there. Names are case-sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#name | DataCfncompatSsmParameterValue#name}

---

##### `allowedPattern`<sup>Optional</sup> <a name="allowedPattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.allowedPattern"></a>

```typescript
public readonly allowedPattern: string;
```

- *Type:* string

A regular expression the resolved value must match **in full** (the expression is anchored at both ends).

~> This is a **cfncompat extension, not a polyfill.** Live testing (T2) showed that `AllowedPattern` on an `AWS::SSM::Parameter::Value<...>` template `Parameter` validates the raw parameter **name** you pass in, never the resolved value: a pattern of `^hello-.*$` against a parameter whose value is `hello-v2` is *rejected*, while `^/cfncompat.*$` -- which matches the name -- is accepted. CloudFormation therefore has no custom-regex validation of resolved SSM values at all. A synthesis backend must **not** map a `CfnParameter`'s `AllowedPattern` onto this argument; there it constrains the literal name, which the backend holds at synth time and can check itself.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#allowed_pattern | DataCfncompatSsmParameterValue#allowed_pattern}

---

##### `allowedValues`<sup>Optional</sup> <a name="allowedValues" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.allowedValues"></a>

```typescript
public readonly allowedValues: string[];
```

- *Type:* string[]

The exact set of values the resolved value may take.

~> A **cfncompat extension, not a polyfill**, for the same reason as `allowed_pattern`: CloudFormation's `AllowedValues` on an SSM-typed `Parameter` is checked against the parameter name, not the resolved value (T2c).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#allowed_values | DataCfncompatSsmParameterValue#allowed_values}

---

##### `label`<sup>Optional</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.label"></a>

```typescript
public readonly label: string;
```

- *Type:* string

Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`.

~> This is a **cfncompat extension, not a polyfill**: CloudFormation supports labels nowhere. A label in a dynamic reference is rejected with *"Incorrect format is used in the following SSM reference"* (T6d), and a `name:label` value behind an `AWS::SSM::Parameter::Value<...>` parameter produces an opaque `InternalFailure` (T1c). It exists here because `GetParameter` supports it; a synthesis backend translating CloudFormation input must never emit it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#label | DataCfncompatSsmParameterValue#label}

---

##### `validate`<sup>Optional</sup> <a name="validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.validate"></a>

```typescript
public readonly validate: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether an AWS-specific `value_type` also checks that the resolved value **exists** in this account and region -- the check CloudFormation performs when it validates a typed parameter.

Defaults to `true`.

Each check costs one extra API call per plan and needs its own IAM permission (for example `ec2:DescribeImages` for `AWS::EC2::Image::Id`). `validate = false` keeps only the always-on syntactic check and makes no extra call. It has no effect when `value_type` is `String`, which has no existence check.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#validate | DataCfncompatSsmParameterValue#validate}

---

##### `valueType`<sup>Optional</sup> <a name="valueType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.valueType"></a>

```typescript
public readonly valueType: string;
```

- *Type:* string

The CloudFormation **inner type** of `AWS::SSM::Parameter::Value<...>`. It has **no default**, because unset and set are two different CloudFormation resolution paths:.

* **Unset** -- dynamic-reference semantics. A `String` or a `StringList` parameter is accepted and `value` is the raw stored string, untrimmed. This is the mode a synthesis backend uses for a `{{resolve:ssm:...}}` reference.
* **Set** -- typed template-parameter semantics. The parameter's Systems Manager type must be `String`; a `StringList` fails with CloudFormation's own *"Types for SSM parameters [...] defined in CFN template and SSM are incompatible"*. This is the mode a backend uses for a `CfnParameter` whose type is `AWS::SSM::Parameter::Value<T>`, with `T` here.

`String` applies no value validation (CloudFormation does not validate a plain `String` either); it only switches on the strict type check. Every other value is one of CloudFormation's AWS-specific parameter types, checked both syntactically and -- unless `validate = false` -- for existence in this account and region, as CloudFormation checks them (T3). Valid values:

- `AWS::EC2::AvailabilityZone::Name`
- `AWS::EC2::Image::Id`
- `AWS::EC2::Instance::Id`
- `AWS::EC2::KeyPair::KeyName`
- `AWS::EC2::SecurityGroup::GroupName`
- `AWS::EC2::SecurityGroup::Id`
- `AWS::EC2::Subnet::Id`
- `AWS::EC2::VPC::Id`
- `AWS::EC2::Volume::Id`
- `AWS::Route53::HostedZone::Id`
- `String`


Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#value_type | DataCfncompatSsmParameterValue#value_type}

---

##### `version`<sup>Optional</sup> <a name="version" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterValue.DataCfncompatSsmParameterValueConfig.property.version"></a>

```typescript
public readonly version: number;
```

- *Type:* number

Pin the read to a specific parameter version, as the `version` segment of `{{resolve:ssm:name:version}}` does -- and, verified live (T1), as a `name:version` value behind an `AWS::SSM::Parameter::Value<...>` parameter does too, including in its `Default`. Mutually exclusive with `label`. Unset means the latest version **at read time**, which Terraform repeats on every plan.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_value#version | DataCfncompatSsmParameterValue#version}

---



