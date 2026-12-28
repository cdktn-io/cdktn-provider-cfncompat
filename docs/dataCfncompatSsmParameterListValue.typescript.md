# `dataCfncompatSsmParameterListValue` Submodule <a name="`dataCfncompatSsmParameterListValue` Submodule" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataCfncompatSsmParameterListValue <a name="DataCfncompatSsmParameterListValue" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value | cfncompat_ssm_parameter_list_value}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer"></a>

```typescript
import { dataCfncompatSsmParameterListValue } from '@cdktn/provider-cfncompat'

new dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue(scope: Construct, id: string, config: DataCfncompatSsmParameterListValueConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig">DataCfncompatSsmParameterListValueConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig">DataCfncompatSsmParameterListValueConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetAllowedPattern">resetAllowedPattern</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetAllowedValues">resetAllowedValues</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetLabel">resetLabel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetValidate">resetValidate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetValueType">resetValueType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetVersion">resetVersion</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `resetAllowedPattern` <a name="resetAllowedPattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetAllowedPattern"></a>

```typescript
public resetAllowedPattern(): void
```

##### `resetAllowedValues` <a name="resetAllowedValues" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetAllowedValues"></a>

```typescript
public resetAllowedValues(): void
```

##### `resetLabel` <a name="resetLabel" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetLabel"></a>

```typescript
public resetLabel(): void
```

##### `resetValidate` <a name="resetValidate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetValidate"></a>

```typescript
public resetValidate(): void
```

##### `resetValueType` <a name="resetValueType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetValueType"></a>

```typescript
public resetValueType(): void
```

##### `resetVersion` <a name="resetVersion" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.resetVersion"></a>

```typescript
public resetVersion(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataCfncompatSsmParameterListValue resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isConstruct"></a>

```typescript
import { dataCfncompatSsmParameterListValue } from '@cdktn/provider-cfncompat'

dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isConstruct(x: any)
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

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformElement"></a>

```typescript
import { dataCfncompatSsmParameterListValue } from '@cdktn/provider-cfncompat'

dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformDataSource"></a>

```typescript
import { dataCfncompatSsmParameterListValue } from '@cdktn/provider-cfncompat'

dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport"></a>

```typescript
import { dataCfncompatSsmParameterListValue } from '@cdktn/provider-cfncompat'

dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataCfncompatSsmParameterListValue resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataCfncompatSsmParameterListValue to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataCfncompatSsmParameterListValue that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataCfncompatSsmParameterListValue to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.arn">arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.lastModifiedDate">lastModifiedDate</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.rawValue">rawValue</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.resolvedVersion">resolvedVersion</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.type">type</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.values">values</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedPatternInput">allowedPatternInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedValuesInput">allowedValuesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.labelInput">labelInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.validateInput">validateInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.valueTypeInput">valueTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.versionInput">versionInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedPattern">allowedPattern</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedValues">allowedValues</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.label">label</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.validate">validate</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.valueType">valueType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.version">version</a></code> | <code>number</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.arn"></a>

```typescript
public readonly arn: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `lastModifiedDate`<sup>Required</sup> <a name="lastModifiedDate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.lastModifiedDate"></a>

```typescript
public readonly lastModifiedDate: string;
```

- *Type:* string

---

##### `rawValue`<sup>Required</sup> <a name="rawValue" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.rawValue"></a>

```typescript
public readonly rawValue: string;
```

- *Type:* string

---

##### `resolvedVersion`<sup>Required</sup> <a name="resolvedVersion" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.resolvedVersion"></a>

```typescript
public readonly resolvedVersion: number;
```

- *Type:* number

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.type"></a>

```typescript
public readonly type: string;
```

- *Type:* string

---

##### `values`<sup>Required</sup> <a name="values" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.values"></a>

```typescript
public readonly values: string[];
```

- *Type:* string[]

---

##### `allowedPatternInput`<sup>Optional</sup> <a name="allowedPatternInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedPatternInput"></a>

```typescript
public readonly allowedPatternInput: string;
```

- *Type:* string

---

##### `allowedValuesInput`<sup>Optional</sup> <a name="allowedValuesInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedValuesInput"></a>

```typescript
public readonly allowedValuesInput: string[];
```

- *Type:* string[]

---

##### `labelInput`<sup>Optional</sup> <a name="labelInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.labelInput"></a>

```typescript
public readonly labelInput: string;
```

- *Type:* string

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `validateInput`<sup>Optional</sup> <a name="validateInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.validateInput"></a>

```typescript
public readonly validateInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `valueTypeInput`<sup>Optional</sup> <a name="valueTypeInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.valueTypeInput"></a>

```typescript
public readonly valueTypeInput: string;
```

- *Type:* string

---

##### `versionInput`<sup>Optional</sup> <a name="versionInput" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.versionInput"></a>

```typescript
public readonly versionInput: number;
```

- *Type:* number

---

##### `allowedPattern`<sup>Required</sup> <a name="allowedPattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedPattern"></a>

```typescript
public readonly allowedPattern: string;
```

- *Type:* string

---

##### `allowedValues`<sup>Required</sup> <a name="allowedValues" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.allowedValues"></a>

```typescript
public readonly allowedValues: string[];
```

- *Type:* string[]

---

##### `label`<sup>Required</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.label"></a>

```typescript
public readonly label: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `validate`<sup>Required</sup> <a name="validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.validate"></a>

```typescript
public readonly validate: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `valueType`<sup>Required</sup> <a name="valueType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.valueType"></a>

```typescript
public readonly valueType: string;
```

- *Type:* string

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.version"></a>

```typescript
public readonly version: number;
```

- *Type:* number

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValue.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataCfncompatSsmParameterListValueConfig <a name="DataCfncompatSsmParameterListValueConfig" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.Initializer"></a>

```typescript
import { dataCfncompatSsmParameterListValue } from '@cdktn/provider-cfncompat'

const dataCfncompatSsmParameterListValueConfig: dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.name">name</a></code> | <code>string</code> | The Systems Manager parameter name, or its full ARN. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.allowedPattern">allowedPattern</a></code> | <code>string</code> | A regular expression **every element** must match in full. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.allowedValues">allowedValues</a></code> | <code>string[]</code> | The exact set of values **every element** may take. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.label">label</a></code> | <code>string</code> | Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.validate">validate</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether an AWS-specific `value_type` also checks that every element **exists** in this account and region, as CloudFormation does. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.valueType">valueType</a></code> | <code>string</code> | The CloudFormation **inner type** of `AWS::SSM::Parameter::Value<...>`, which decides how each element of the resolved list is validated. Defaults to `List<String>`. |
| <code><a href="#@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.version">version</a></code> | <code>number</code> | Pin the read to a specific parameter version. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

The Systems Manager parameter name, or its full ARN.

A parameter shared from another AWS account must be given as its full ARN. Names are case-sensitive.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#name | DataCfncompatSsmParameterListValue#name}

---

##### `allowedPattern`<sup>Optional</sup> <a name="allowedPattern" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.allowedPattern"></a>

```typescript
public readonly allowedPattern: string;
```

- *Type:* string

A regular expression **every element** must match in full.

~> A **cfncompat extension, not a polyfill.** CloudFormation's `AllowedPattern` on an SSM-typed `Parameter` validates the parameter **name**, not the resolved value (T2); it has no custom-regex validation of resolved SSM values at all. A synthesis backend must not map a `CfnParameter`'s constraints onto this argument.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#allowed_pattern | DataCfncompatSsmParameterListValue#allowed_pattern}

---

##### `allowedValues`<sup>Optional</sup> <a name="allowedValues" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.allowedValues"></a>

```typescript
public readonly allowedValues: string[];
```

- *Type:* string[]

The exact set of values **every element** may take.

~> A **cfncompat extension, not a polyfill**, for the same reason as `allowed_pattern` (T2).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#allowed_values | DataCfncompatSsmParameterListValue#allowed_values}

---

##### `label`<sup>Optional</sup> <a name="label" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.label"></a>

```typescript
public readonly label: string;
```

- *Type:* string

Pin the read to a [parameter label](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-labels.html). Mutually exclusive with `version`.

~> A **cfncompat extension, not a polyfill**: CloudFormation supports Systems Manager labels nowhere -- neither in a dynamic reference (T6d) nor behind a typed parameter (T1c). A synthesis backend translating CloudFormation input must never emit it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#label | DataCfncompatSsmParameterListValue#label}

---

##### `validate`<sup>Optional</sup> <a name="validate" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.validate"></a>

```typescript
public readonly validate: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether an AWS-specific `value_type` also checks that every element **exists** in this account and region, as CloudFormation does.

Defaults to `true`. The check is one batched API call for the whole list (`route53:GetHostedZone` excepted -- Route 53 has no batch read, so that one costs a call per distinct id).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#validate | DataCfncompatSsmParameterListValue#validate}

---

##### `valueType`<sup>Optional</sup> <a name="valueType" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.valueType"></a>

```typescript
public readonly valueType: string;
```

- *Type:* string

The CloudFormation **inner type** of `AWS::SSM::Parameter::Value<...>`, which decides how each element of the resolved list is validated. Defaults to `List<String>`.

`List<String>` and `CommaDelimitedList` apply no per-element type validation. Every `List<AWS::...>` value checks each element both syntactically and -- unless `validate = false` -- for existence, in one batched API call. CloudFormation has no `List<AWS::EC2::KeyPair::KeyName>`, so neither does this data source. Valid values:

- `CommaDelimitedList`
- `List<AWS::EC2::AvailabilityZone::Name>`
- `List<AWS::EC2::Image::Id>`
- `List<AWS::EC2::Instance::Id>`
- `List<AWS::EC2::SecurityGroup::GroupName>`
- `List<AWS::EC2::SecurityGroup::Id>`
- `List<AWS::EC2::Subnet::Id>`
- `List<AWS::EC2::VPC::Id>`
- `List<AWS::EC2::Volume::Id>`
- `List<AWS::Route53::HostedZone::Id>`
- `List<String>`


Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#value_type | DataCfncompatSsmParameterListValue#value_type}

---

##### `version`<sup>Optional</sup> <a name="version" id="@cdktn/provider-cfncompat.dataCfncompatSsmParameterListValue.DataCfncompatSsmParameterListValueConfig.property.version"></a>

```typescript
public readonly version: number;
```

- *Type:* number

Pin the read to a specific parameter version.

Mutually exclusive with `label`. Unset means the latest version at read time.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cdktn-io/cfncompat/0.4.0/docs/data-sources/ssm_parameter_list_value#version | DataCfncompatSsmParameterListValue#version}

---



